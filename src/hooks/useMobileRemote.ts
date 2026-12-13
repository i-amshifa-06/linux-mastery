import { useCallback, useEffect, useRef, useState } from 'react';
import type { RealtimeChannel } from '@supabase/supabase-js';
import {
  callRemoteSessionApi,
  getSupabaseClient,
  isSupabaseConfigured,
} from '../lib/supabase';
import type {
  PairControllerResponse,
  PresenterStatePayload,
  RemoteCommandPayload,
  RemoteCommandType,
  RemoteConnectionStatus,
} from '../types/remote';

interface StoredControllerSession {
  sessionCode: string;
  controllerId: string;
  controllerToken: string;
  deviceLabel: string;
  expiresAt: string;
  sessionExpiresAt: string;
}

const STORAGE_KEY = 'lm_mobile_controller_v1';

function createNonce(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function useMobileRemote(totalSlidesFallback: number) {
  const [controllerSession, setControllerSession] =
    useState<StoredControllerSession | null>(() => {
      try {
        const raw = sessionStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw) as StoredControllerSession;
        if (!parsed?.sessionCode || !parsed?.controllerId || !parsed?.controllerToken) {
          return null;
        }
        if (new Date(parsed.expiresAt).getTime() <= Date.now()) {
          sessionStorage.removeItem(STORAGE_KEY);
          return null;
        }
        return parsed;
      } catch {
        return null;
      }
    });

  const [connectionStatus, setConnectionStatus] =
    useState<RemoteConnectionStatus>('disconnected');
  const [presenterOnline, setPresenterOnline] = useState(false);
  const [presenterState, setPresenterState] = useState<PresenterStatePayload | null>(null);
  const [isPairing, setIsPairing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const channelRef = useRef<RealtimeChannel | null>(null);
  const lastNavAtRef = useRef<number>(0);

  const disconnect = useCallback(async (reason?: string) => {
    const activeChannel = channelRef.current;
    channelRef.current = null;
    sessionStorage.removeItem(STORAGE_KEY);
    setControllerSession(null);
    setPresenterOnline(false);
    setPresenterState(null);
    setConnectionStatus('disconnected');
    if (reason) {
      setError(reason);
    }
    if (activeChannel && isSupabaseConfigured) {
      try {
        await activeChannel.untrack();
        await getSupabaseClient().removeChannel(activeChannel);
      } catch {
        // Ignore cleanup errors
      }
    }
  }, []);

  const sendCommand = useCallback(
    async (command: RemoteCommandType, slideIndex?: number) => {
      if (!controllerSession || !channelRef.current) return;

      // Prevent accidental double-taps on navigation buttons
      if (command === 'NEXT_SLIDE' || command === 'PREVIOUS_SLIDE') {
        const now = Date.now();
        if (now - lastNavAtRef.current < 180) return;
        lastNavAtRef.current = now;
      }

      const payload: RemoteCommandPayload = {
        command,
        slideIndex,
        controllerId: controllerSession.controllerId,
        controllerToken: controllerSession.controllerToken,
        nonce: createNonce(),
        sentAt: Date.now(),
      };

      await channelRef.current.send({
        type: 'broadcast',
        event: 'remote_command',
        payload,
      });
    },
    [controllerSession]
  );

  const pair = useCallback(
    async (sessionCodeInput: string, pinInput: string, deviceLabelInput?: string) => {
      if (!isSupabaseConfigured) {
        setError(
          'Supabase is not configured. Check VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY.'
        );
        return;
      }

      const sessionCode = sessionCodeInput.trim().toUpperCase();
      const pin = pinInput.trim();
      const deviceLabel = (deviceLabelInput || 'Android Remote').trim();

      if (!/^LM-[A-Z0-9]{6}$/.test(sessionCode)) {
        setError('Enter a valid Session ID (e.g. LM-A7K9P2).');
        return;
      }

      if (!/^\d{6}$/.test(pin)) {
        setError('Enter the 6-digit pairing PIN shown on the laptop.');
        return;
      }

      setIsPairing(true);
      setError(null);
      try {
        const res = await callRemoteSessionApi<PairControllerResponse>({
          action: 'pair',
          sessionCode,
          pin,
          deviceLabel,
        });

        const nextSession: StoredControllerSession = {
          sessionCode: res.sessionCode,
          controllerId: res.controllerId,
          controllerToken: res.controllerToken,
          deviceLabel: res.deviceLabel,
          expiresAt: res.expiresAt,
          sessionExpiresAt: res.sessionExpiresAt,
        };
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(nextSession));
        setControllerSession(nextSession);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Pairing failed');
      } finally {
        setIsPairing(false);
      }
    },
    []
  );

  // Connect to Realtime channel when paired
  useEffect(() => {
    if (!controllerSession || !isSupabaseConfigured) {
      return;
    }

    const supabase = getSupabaseClient();
    const connectTimer = window.setTimeout(() => setConnectionStatus('connecting'), 0);

    const channel = supabase.channel(
      `linux-mastery:session:${controllerSession.sessionCode}`,
      {
        config: {
          broadcast: { self: false, ack: true },
          presence: { key: controllerSession.controllerId },
        },
      }
    );
    channelRef.current = channel;

    channel
      .on('broadcast', { event: 'presenter_state' }, ({ payload }) => {
        const state = payload as PresenterStatePayload;
        if (state && typeof state.currentIndex === 'number') {
          setPresenterState(state);
        }
      })
      .on('broadcast', { event: 'controller_revoked' }, ({ payload }) => {
        const data = payload as { controllerId?: string };
        if (data?.controllerId === controllerSession.controllerId) {
          void disconnect('Your controller access was revoked by the presenter.');
        }
      })
      .on('broadcast', { event: 'session_ended' }, () => {
        void disconnect('The presentation session has ended.');
      })
      .on('presence', { event: 'sync' }, () => {
        const state = channel.presenceState<{ role?: string }>();
        const hasPresenter = Object.values(state).some((entries) =>
          entries.some((entry) => entry.role === 'presenter')
        );
        setPresenterOnline(hasPresenter);
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          setConnectionStatus('connected');
          await channel.track({
            role: 'controller',
            controllerId: controllerSession.controllerId,
            deviceLabel: controllerSession.deviceLabel,
          });
          await channel.send({
            type: 'broadcast',
            event: 'remote_command',
            payload: {
              command: 'SYNC_STATE',
              controllerId: controllerSession.controllerId,
              controllerToken: controllerSession.controllerToken,
              nonce: createNonce(),
              sentAt: Date.now(),
            } satisfies RemoteCommandPayload,
          });
        } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          setConnectionStatus('reconnecting');
        } else if (status === 'CLOSED') {
          setConnectionStatus('disconnected');
        }
      });

    const handleVisibility = () => {
      if (document.visibilityState === 'visible' && channelRef.current) {
        if (new Date(controllerSession.expiresAt).getTime() <= Date.now()) {
          void disconnect('Controller session expired. Please pair again.');
          return;
        }
        void channelRef.current.send({
          type: 'broadcast',
          event: 'remote_command',
          payload: {
            command: 'SYNC_STATE',
            controllerId: controllerSession.controllerId,
            controllerToken: controllerSession.controllerToken,
            nonce: createNonce(),
            sentAt: Date.now(),
          } satisfies RemoteCommandPayload,
        });
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.clearTimeout(connectTimer);
      document.removeEventListener('visibilitychange', handleVisibility);
      channelRef.current = null;
      void supabase.removeChannel(channel);
    };
  }, [controllerSession, disconnect]);

  // Auto-expire controller token locally
  useEffect(() => {
    if (!controllerSession) return;
    const remainingMs = Math.max(
      0,
      new Date(controllerSession.expiresAt).getTime() - Date.now()
    );
    const timer = window.setTimeout(() => {
      void disconnect('Controller session expired. Please pair again.');
    }, remainingMs);
    return () => window.clearTimeout(timer);
  }, [controllerSession, disconnect]);

  const effectiveStatus: RemoteConnectionStatus = controllerSession
    ? connectionStatus
    : 'disconnected';

  return {
    isConfigured: isSupabaseConfigured,
    isPaired: Boolean(controllerSession),
    controllerSession,
    connectionStatus: effectiveStatus,
    presenterOnline,
    currentIndex: presenterState?.currentIndex ?? 0,
    totalSlides: presenterState?.totalSlides ?? totalSlidesFallback,
    slideTitle: presenterState?.slideTitle ?? 'Waiting for slide sync...',
    slideShortTitle: presenterState?.slideShortTitle ?? 'Synced',
    isBlackScreen: presenterState?.isBlackScreen ?? false,
    isFullscreen: presenterState?.isFullscreen ?? false,
    isPairing,
    error,
    pair,
    disconnect,
    nextSlide: () => sendCommand('NEXT_SLIDE'),
    prevSlide: () => sendCommand('PREVIOUS_SLIDE'),
    goToSlide: (index: number) => sendCommand('GOTO_SLIDE', index),
    toggleBlackScreen: () => sendCommand('TOGGLE_BLACK_SCREEN'),
    requestFullscreen: () => sendCommand('REQUEST_FULLSCREEN'),
    syncState: () => sendCommand('SYNC_STATE'),
  };
}
