-- Linux Mastery Remote v1.0
-- Secure session & controller tables (accessed exclusively via Edge Functions using service_role)

CREATE TABLE IF NOT EXISTS public.presentation_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_code text NOT NULL UNIQUE,
  pin_hash text NOT NULL,
  pin_salt text NOT NULL,
  presenter_token_hash text NOT NULL,
  max_controllers integer NOT NULL DEFAULT 1 CHECK (max_controllers >= 1 AND max_controllers <= 10),
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'ended')),
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL
);

CREATE TABLE IF NOT EXISTS public.presentation_controllers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid NOT NULL REFERENCES public.presentation_sessions(id) ON DELETE CASCADE,
  device_label text NOT NULL DEFAULT 'Mobile Controller',
  token_hash text NOT NULL,
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'revoked')),
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL,
  last_seen_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_presentation_sessions_code_status
  ON public.presentation_sessions (session_code, status);

CREATE INDEX IF NOT EXISTS idx_presentation_controllers_session_status
  ON public.presentation_controllers (session_id, status);

ALTER TABLE public.presentation_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.presentation_controllers ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.presentation_sessions FROM anon, authenticated;
REVOKE ALL ON public.presentation_controllers FROM anon, authenticated;
