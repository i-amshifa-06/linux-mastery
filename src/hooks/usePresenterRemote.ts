import { useCallback, useEffect, useRef, useState } from 'react';
import type { RealtimeChannel } from '@supabase/supabase-js';
import {
  callRemoteSessionApi,
  getSupabaseClient,
  isSupabaseConfigured,
} from '../lib/supabase';
import type {
  ControllerInfo,
  CreateSessionResponse,
  PresenterStatePayload,
  RemoteCommandPayload,
  RemoteConnectionStatus,
} from '../types/remote';

interface PresenterSessionState {
  sessionCode: string;
  pin: string;
  presenterToken: string;
  maxControllers: number;
  expiresAt: string;
}

interface UsePresenterRemoteOptions {
  currentIndex: number;
  totalSlides: number;
  slideTitle: string;
  slideShortTitle: string;
  isBlackScreen: boolean;
  isFullscreen: boolean;
  onNextSlide: () => void;
  onPrevSlide: () => void;
  onGoToSlide: (index: number) => void;
  onToggleBlackScreen: () => void;
  onRequestFullscreen: () => void;
}

const STORAGE_KEY = 'lm_presenter_session_v1';
const MAX_SEEN_NONCES = 200;

export function usePresenterRemote({
  currentIndex,
  totalSlides,
  slideTitle,
  slideShortTitle,
  isBlackScreen,
  isFullscreen,
  onNextSlide,
  onPrevSlide,
  onGoToSlide,
  onToggleBlackScreen,
  onRequestFullscreen,
}: UsePresenterRemoteOptions) {
  const [session, setSession] = useState<PresenterSessionState | null>(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as PresenterSessionState;
      if (!parsed?.sessionCode || !parsed?.presenterToken || !parsed?.expiresAt) {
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
  const [controllers, setControllers] = useState<ControllerInfo[]>([]);
  const [onlineControllerIds, setOnlineControllerIds] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  const channelRef = useRef<RealtimeChannel | null>(null);
  const verifiedTokensRef = useRef<Map<string, { token: string; expiresAt: number }>>(
    new Map()
  );
  const seenNoncesRef = useRef<string[]>([]);
  const notifyTimerRef = useRef<number | null>(null);

  const callbacksRef = useRef({
    onNextSlide,
    onPrevSlide,
    onGoToSlide,
    onToggleBlackScreen,
    onRequestFullscreen,
  });

  const stateRef = useRef({
    currentIndex,
    totalSlides,
    slideTitle,
    slideShortTitle,
    isBlackScreen,
    isFullscreen,
  });

  useEffect(() => {
    callbacksRef.current = {
      onNextSlide,
      onPrevSlide,
      onGoToSlide,
      onToggleBlackScreen,
      onRequestFullscreen,
    };
    stateRef.current = {
      currentIndex,
      totalSlides,
      slideTitle,
      slideShortTitle,
      isBlackScreen,
      isFullscreen,
    };
  }, [
    onNextSlide,
    onPrevSlide,
    onGoToSlide,
    onToggleBlackScreen,
    onRequestFullscreen,
    currentIndex,
    totalSlides,
    slideTitle,
    slideShortTitle,
    isBlackScreen,
    isFullscreen,
  ]);

  const showToast = useCallback((msg: string) => {
    setNotification(msg);
    if (notifyTimerRef.current) {
      window.clearTimeout(notifyTimerRef.current);
    }
    notifyTimerRef.current = window.setTimeout(() => {
      setNotification(null);
    }, 3500);
  }, []);

  const broadcastState = useCallback(
    async (activeSession: PresenterSessionState | null) => {
      const channel = channelRef.current;
      if (!channel || !activeSession) return;

      const s = stateRef.current;
      const payload: PresenterStatePayload = {
        sessionCode: activeSession.sessionCode,
        currentIndex: s.currentIndex,
        totalSlides: s.totalSlides,
        slideTitle: s.slideTitle,
        slideShortTitle: s.slideShortTitle,
        isBlackScreen: s.isBlackScreen,
        isFullscreen: s.isFullscreen,
        sessionExpiresAt: activeSession.expiresAt,
        updatedAt: Date.now(),
      };

      await channel.send({
        type: 'broadcast',
        event: 'presenter_state',
        payload,
      });
    },
    []
  );

  const refreshControllers = useCallback(async (activeSession: PresenterSessionState) => {
    try {
      const res = await callRemoteSessionApi<{ controllers: ControllerInfo[] }>({
        action: 'list_controllers',
        sessionCode: activeSession.sessionCode,
        presenterToken: activeSession.presenterToken,
      });
      setControllers(res.controllers);
    } catch {
      // Ignore transient list errors; Realtime presence still tracks live connections
    }
  }, []);

  const enableRemote = useCallback(
    async (maxControllers = 1) => {
      if (!isSupabaseConfigured) {
        setError(
          'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY.'
        );
        return;
      }

      setIsLoading(true);
      setError(null);
      try {
        const res = await callRemoteSessionApi<CreateSessionResponse>({
          action: 'create',
          maxControllers,
          ttlMinutes: 180,
        });
        const nextSession: PresenterSessionState = {
          sessionCode: res.sessionCode,
          pin: res.pin,
          presenterToken: res.presenterToken,
          maxControllers: res.maxControllers,
          expiresAt: res.expiresAt,
        };
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(nextSession));
        verifiedTokensRef.current.clear();
        seenNoncesRef.current = [];
        setControllers([]);
        setOnlineControllerIds([]);
        setSession(nextSession);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to create remote session');
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const endSession = useCallback(async () => {
    const active = session;
    setSession(null);
    setControllers([]);
    setOnlineControllerIds([]);
    setConnectionStatus('disconnected');
    verifiedTokensRef.current.clear();
    sessionStorage.removeItem(STORAGE_KEY);

    if (channelRef.current && active) {
      await channelRef.current.send({
        type: 'broadcast',
        event: 'session_ended',
        payload: { sessionCode: active.sessionCode },
      });
    }

    if (active) {
      try {
        await callRemoteSessionApi({
          action: 'end_session',
          sessionCode: active.sessionCode,
          presenterToken: active.presenterToken,
        });
      } catch {
        // Session already cleared locally
      }
    }
  }, [session]);

  const revokeController = useCallback(
    async (controllerId: string) => {
      if (!session) return;
      setError(null);
      try {
        await callRemoteSessionApi({
          action: 'revoke_controller',
          sessionCode: session.sessionCode,
          presenterToken: session.presenterToken,
          controllerId,
        });
        verifiedTokensRef.current.delete(controllerId);
        setControllers((prev) => prev.filter((c) => c.id !== controllerId));
        if (channelRef.current) {
          await channelRef.current.send({
            type: 'broadcast',
            event: 'controller_revoked',
            payload: { controllerId },
          });
        }
        showToast('Controller access revoked');
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to revoke controller');
      }
    },
    [session, showToast]
  );

  const updateControllerLimit = useCallback(
    async (maxControllers: number) => {
      if (!session) return;
      setError(null);
      try {
        const res = await callRemoteSessionApi<{ maxControllers: number }>({
          action: 'update_limit',
          sessionCode: session.sessionCode,
          presenterToken: session.presenterToken,
          maxControllers,
        });
        const updated = { ...session, maxControllers: res.maxControllers };
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        setSession(updated);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to update controller limit');
      }
    },
    [session]
  );

  // Subscribe to Realtime channel whenever an active session exists
  useEffect(() => {
    if (!session || !isSupabaseConfigured) {
      return;
    }

    const supabase = getSupabaseClient();
    const connectTimer = window.setTimeout(() => setConnectionStatus('connecting'), 0);

    const channel = supabase.channel(`linux-mastery:session:${session.sessionCode}`, {
      config: {
        broadcast: { self: false, ack: true },
        presence: { key: 'presenter' },
      },
    });
    channelRef.current = channel;

    const validateAndDispatch = async (msg: RemoteCommandPayload) => {
      if (!msg || !msg.command || !msg.controllerId || !msg.controllerToken || !msg.nonce) {
        return;
      }

      // Reject stale/replayed commands older than 60 seconds
      if (typeof msg.sentAt !== 'number' || Math.abs(Date.now() - msg.sentAt) > 60_000) {
        return;
      }

      // Prevent duplicate execution
      if (seenNoncesRef.current.includes(msg.nonce)) {
        return;
      }
      seenNoncesRef.current.push(msg.nonce);
      if (seenNoncesRef.current.length > MAX_SEEN_NONCES) {
        seenNoncesRef.current.shift();
      }

      // Verify controller token (cached until expiry)
      const cached = verifiedTokensRef.current.get(msg.controllerId);
      const now = Date.now();
      let authorized =
        Boolean(cached) &&
        cached!.token === msg.controllerToken &&
        cached!.expiresAt > now;

      if (!authorized) {
        try {
          const check = await callRemoteSessionApi<{
            valid: boolean;
            expiresAt?: string;
            deviceLabel?: string;
          }>({
            action: 'validate_controller',
            sessionCode: session.sessionCode,
            presenterToken: session.presenterToken,
            controllerId: msg.controllerId,
            controllerToken: msg.controllerToken,
          });
          if (check.valid && check.expiresAt) {
            verifiedTokensRef.current.set(msg.controllerId, {
              token: msg.controllerToken,
              expiresAt: new Date(check.expiresAt).getTime(),
            });
            authorized = true;
            void refreshControllers(session);
          }
        } catch {
          authorized = false;
        }
      }

      if (!authorized) {
        return;
      }

      const cb = callbacksRef.current;
      switch (msg.command) {
        case 'NEXT_SLIDE':
          cb.onNextSlide();
          break;
        case 'PREVIOUS_SLIDE':
          cb.onPrevSlide();
          break;
        case 'GOTO_SLIDE':
          if (
            typeof msg.slideIndex === 'number' &&
            Number.isInteger(msg.slideIndex) &&
            msg.slideIndex >= 0 &&
            msg.slideIndex < stateRef.current.totalSlides
          ) {
            cb.onGoToSlide(msg.slideIndex);
          }
          break;
        case 'TOGGLE_BLACK_SCREEN':
          cb.onToggleBlackScreen();
          break;
        case 'REQUEST_FULLSCREEN':
          cb.onRequestFullscreen();
          break;
        case 'SYNC_STATE':
        case 'PING':
          void broadcastState(session);
          break;
      }
    };

    channel
      .on('broadcast', { event: 'remote_command' }, ({ payload }) => {
        void validateAndDispatch(payload as RemoteCommandPayload);
      })
      .on('presence', { event: 'sync' }, () => {
        const presenceState = channel.presenceState<{
          role?: string;
          controllerId?: string;
          deviceLabel?: string;
        }>();
        const ids: string[] = [];
        Object.values(presenceState).forEach((entries) => {
          entries.forEach((entry) => {
            if (entry.role === 'controller' && entry.controllerId) {
              ids.push(entry.controllerId);
            }
          });
        });
        setOnlineControllerIds(Array.from(new Set(ids)));
      })
      .on('presence', { event: 'join' }, ({ newPresences }) => {
        const joinedController = newPresences.find(
          (p) => (p as { role?: string }).role === 'controller'
        ) as { deviceLabel?: string } | undefined;
        if (joinedController) {
          showToast(`${joinedController.deviceLabel || 'Mobile controller'} connected`);
          void refreshControllers(session);
          void broadcastState(session);
        }
      })
      .on('presence', { event: 'leave' }, ({ leftPresences }) => {
        const leftController = leftPresences.find(
          (p) => (p as { role?: string }).role === 'controller'
        ) as { deviceLabel?: string } | undefined;
        if (leftController) {
          showToast(`${leftController.deviceLabel || 'Mobile controller'} disconnected`);
        }
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          setConnectionStatus('connected');
          await channel.track({ role: 'presenter', onlineAt: new Date().toISOString() });
          void refreshControllers(session);
          void broadcastState(session);
        } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          setConnectionStatus('reconnecting');
        } else if (status === 'CLOSED') {
          setConnectionStatus('disconnected');
        }
      });

    return () => {
      window.clearTimeout(connectTimer);
      channelRef.current = null;
      void supabase.removeChannel(channel);
    };
  }, [session, broadcastState, refreshControllers, showToast]);

  // Broadcast updated slide / black-screen / fullscreen state whenever it changes
  useEffect(() => {
    if (session && connectionStatus === 'connected') {
      void broadcastState(session);
    }
  }, [
    session,
    connectionStatus,
    currentIndex,
    isBlackScreen,
    isFullscreen,
    broadcastState,
  ]);

  // Auto-expire session locally when expiresAt is reached
  useEffect(() => {
    if (!session) return;
    const remainingMs = Math.max(
      0,
      new Date(session.expiresAt).getTime() - Date.now()
    );
    const timer = window.setTimeout(() => {
      showToast('Remote session expired');
      void endSession();
    }, remainingMs);
    return () => window.clearTimeout(timer);
  }, [session, endSession, showToast]);

  const effectiveConnectionStatus: RemoteConnectionStatus = session
    ? connectionStatus
    : 'disconnected';

  return {
    session,
    connectionStatus: effectiveConnectionStatus,
    controllers,
    onlineControllerIds,
    isLoading,
    error,
    notification,
    isConfigured: isSupabaseConfigured,
    enableRemote,
    endSession,
    revokeController,
    updateControllerLimit,
  };
}
