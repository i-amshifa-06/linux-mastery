import { createClient } from 'jsr:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const SESSION_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

function randomFromAlphabet(length: number, alphabet: string): string {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  let out = '';
  for (let i = 0; i < length; i++) {
    out += alphabet[bytes[i] % alphabet.length];
  }
  return out;
}

function randomHex(byteLength = 32): string {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

function randomPin(): string {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  const num = buf[0] % 1_000_000;
  return String(num).padStart(6, '0');
}

async function sha256Hex(value: string): Promise<string> {
  const encoded = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', encoded);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405);
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

  if (!supabaseUrl || !serviceRoleKey) {
    return jsonResponse({ error: 'Server configuration missing' }, 500);
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  let payload: Record<string, unknown>;
  try {
    payload = await req.json();
  } catch {
    return jsonResponse({ error: 'Invalid JSON body' }, 400);
  }

  const action = typeof payload.action === 'string' ? payload.action : '';

  if (action === 'create') {
    const rawMax = Number(payload.maxControllers ?? 1);
    const maxControllers = Number.isFinite(rawMax)
      ? Math.min(10, Math.max(1, Math.floor(rawMax)))
      : 1;
    const rawTtl = Number(payload.ttlMinutes ?? 180);
    const ttlMinutes = Number.isFinite(rawTtl)
      ? Math.min(480, Math.max(15, Math.floor(rawTtl)))
      : 180;

    const sessionCode = `LM-${randomFromAlphabet(6, SESSION_ALPHABET)}`;
    const pin = randomPin();
    const pinSalt = randomHex(16);
    const presenterToken = randomHex(32);

    const pinHash = await sha256Hex(`${pinSalt}:${pin}`);
    const presenterTokenHash = await sha256Hex(presenterToken);
    const expiresAt = new Date(Date.now() + ttlMinutes * 60_000).toISOString();

    const { error } = await supabase.from('presentation_sessions').insert({
      session_code: sessionCode,
      pin_hash: pinHash,
      pin_salt: pinSalt,
      presenter_token_hash: presenterTokenHash,
      max_controllers: maxControllers,
      status: 'active',
      expires_at: expiresAt,
    });

    if (error) {
      return jsonResponse({ error: 'Failed to create session' }, 500);
    }

    return jsonResponse({
      sessionCode,
      pin,
      presenterToken,
      maxControllers,
      expiresAt,
    });
  }

  const sessionCode =
    typeof payload.sessionCode === 'string'
      ? payload.sessionCode.trim().toUpperCase()
      : '';

  if (!/^LM-[A-Z0-9]{6}$/.test(sessionCode)) {
    return jsonResponse({ error: 'Invalid session ID format' }, 400);
  }

  const { data: session, error: sessionErr } = await supabase
    .from('presentation_sessions')
    .select('*')
    .eq('session_code', sessionCode)
    .maybeSingle();

  if (sessionErr || !session) {
    return jsonResponse({ error: 'Presentation session not found' }, 404);
  }

  const nowIso = new Date().toISOString();
  if (session.status !== 'active' || session.expires_at <= nowIso) {
    return jsonResponse({ error: 'Presentation session has expired or ended' }, 410);
  }

  if (action === 'pair') {
    const pin = typeof payload.pin === 'string' ? payload.pin.trim() : '';
    if (!/^\d{6}$/.test(pin)) {
      return jsonResponse({ error: 'PIN must be a 6-digit code' }, 400);
    }

    const candidatePinHash = await sha256Hex(`${session.pin_salt}:${pin}`);
    if (!timingSafeEqual(candidatePinHash, session.pin_hash)) {
      return jsonResponse({ error: 'Invalid session PIN' }, 401);
    }

    const { count, error: countErr } = await supabase
      .from('presentation_controllers')
      .select('id', { count: 'exact', head: true })
      .eq('session_id', session.id)
      .eq('status', 'active')
      .gt('expires_at', nowIso);

    if (countErr) {
      return jsonResponse({ error: 'Failed to verify controller capacity' }, 500);
    }

    if ((count ?? 0) >= session.max_controllers) {
      return jsonResponse(
        {
          error: `Controller limit reached (max ${session.max_controllers}). Ask the presenter to increase the limit or revoke an existing controller.`,
        },
        409
      );
    }

    const rawLabel =
      typeof payload.deviceLabel === 'string' ? payload.deviceLabel.trim() : '';
    const deviceLabel = (rawLabel || 'Mobile Controller').slice(0, 48);

    const controllerToken = randomHex(32);
    const tokenHash = await sha256Hex(controllerToken);
    const twoHoursLater = Date.now() + 120 * 60_000;
    const sessionExpiryMs = new Date(session.expires_at).getTime();
    const controllerExpiresAt = new Date(
      Math.min(twoHoursLater, sessionExpiryMs)
    ).toISOString();

    const { data: controller, error: insertErr } = await supabase
      .from('presentation_controllers')
      .insert({
        session_id: session.id,
        device_label: deviceLabel,
        token_hash: tokenHash,
        status: 'active',
        expires_at: controllerExpiresAt,
      })
      .select('id, device_label, expires_at')
      .single();

    if (insertErr || !controller) {
      return jsonResponse({ error: 'Failed to pair controller' }, 500);
    }

    return jsonResponse({
      controllerId: controller.id,
      controllerToken,
      sessionCode: session.session_code,
      deviceLabel: controller.device_label,
      expiresAt: controller.expires_at,
      sessionExpiresAt: session.expires_at,
    });
  }

  // All remaining actions require valid presenterToken
  const presenterToken =
    typeof payload.presenterToken === 'string' ? payload.presenterToken.trim() : '';
  if (!presenterToken) {
    return jsonResponse({ error: 'Presenter authorization required' }, 401);
  }

  const presenterTokenHash = await sha256Hex(presenterToken);
  if (!timingSafeEqual(presenterTokenHash, session.presenter_token_hash)) {
    return jsonResponse({ error: 'Invalid presenter token' }, 403);
  }

  if (action === 'validate_controller') {
    const controllerId =
      typeof payload.controllerId === 'string' ? payload.controllerId.trim() : '';
    const controllerToken =
      typeof payload.controllerToken === 'string' ? payload.controllerToken.trim() : '';

    if (!controllerId || !controllerToken) {
      return jsonResponse({ valid: false, error: 'Missing controller credentials' }, 401);
    }

    const { data: controller } = await supabase
      .from('presentation_controllers')
      .select('id, device_label, token_hash, status, expires_at')
      .eq('id', controllerId)
      .eq('session_id', session.id)
      .maybeSingle();

    if (
      !controller ||
      controller.status !== 'active' ||
      controller.expires_at <= nowIso
    ) {
      return jsonResponse({ valid: false, error: 'Controller revoked or expired' }, 401);
    }

    const candidateHash = await sha256Hex(controllerToken);
    if (!timingSafeEqual(candidateHash, controller.token_hash)) {
      return jsonResponse({ valid: false, error: 'Invalid controller token' }, 403);
    }

    await supabase
      .from('presentation_controllers')
      .update({ last_seen_at: nowIso })
      .eq('id', controller.id);

    return jsonResponse({
      valid: true,
      controllerId: controller.id,
      deviceLabel: controller.device_label,
      expiresAt: controller.expires_at,
    });
  }

  if (action === 'list_controllers') {
    const { data: controllers, error: listErr } = await supabase
      .from('presentation_controllers')
      .select('id, device_label, created_at, expires_at, last_seen_at')
      .eq('session_id', session.id)
      .eq('status', 'active')
      .gt('expires_at', nowIso)
      .order('created_at', { ascending: true });

    if (listErr) {
      return jsonResponse({ error: 'Failed to list controllers' }, 500);
    }

    return jsonResponse({
      controllers: (controllers ?? []).map((c) => ({
        id: c.id,
        deviceLabel: c.device_label,
        createdAt: c.created_at,
        expiresAt: c.expires_at,
        lastSeenAt: c.last_seen_at,
      })),
    });
  }

  if (action === 'revoke_controller') {
    const controllerId =
      typeof payload.controllerId === 'string' ? payload.controllerId.trim() : '';
    if (!controllerId) {
      return jsonResponse({ error: 'Missing controllerId' }, 400);
    }

    const { error: revokeErr } = await supabase
      .from('presentation_controllers')
      .update({ status: 'revoked' })
      .eq('id', controllerId)
      .eq('session_id', session.id);

    if (revokeErr) {
      return jsonResponse({ error: 'Failed to revoke controller' }, 500);
    }

    return jsonResponse({ revoked: true, controllerId });
  }

  if (action === 'update_limit') {
    const rawMax = Number(payload.maxControllers);
    if (!Number.isFinite(rawMax) || rawMax < 1 || rawMax > 10) {
      return jsonResponse({ error: 'maxControllers must be between 1 and 10' }, 400);
    }
    const maxControllers = Math.floor(rawMax);

    const { error: updateErr } = await supabase
      .from('presentation_sessions')
      .update({ max_controllers: maxControllers })
      .eq('id', session.id);

    if (updateErr) {
      return jsonResponse({ error: 'Failed to update controller limit' }, 500);
    }

    return jsonResponse({ maxControllers });
  }

  if (action === 'end_session') {
    await supabase
      .from('presentation_controllers')
      .update({ status: 'revoked' })
      .eq('session_id', session.id)
      .eq('status', 'active');

    await supabase
      .from('presentation_sessions')
      .update({ status: 'ended' })
      .eq('id', session.id);

    return jsonResponse({ ended: true });
  }

  return jsonResponse({ error: 'Unsupported action' }, 400);
});
