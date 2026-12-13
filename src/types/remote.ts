export type RemoteCommandType =
  | 'NEXT_SLIDE'
  | 'PREVIOUS_SLIDE'
  | 'GOTO_SLIDE'
  | 'TOGGLE_BLACK_SCREEN'
  | 'REQUEST_FULLSCREEN'
  | 'SYNC_STATE'
  | 'PING';

export interface RemoteCommandPayload {
  command: RemoteCommandType;
  slideIndex?: number;
  controllerId: string;
  controllerToken: string;
  nonce: string;
  sentAt: number;
}

export interface PresenterStatePayload {
  sessionCode: string;
  currentIndex: number;
  totalSlides: number;
  slideTitle: string;
  slideShortTitle: string;
  isBlackScreen: boolean;
  isFullscreen: boolean;
  sessionExpiresAt: string;
  updatedAt: number;
}

export interface CreateSessionResponse {
  sessionCode: string;
  pin: string;
  presenterToken: string;
  maxControllers: number;
  expiresAt: string;
}

export interface PairControllerResponse {
  controllerId: string;
  controllerToken: string;
  sessionCode: string;
  deviceLabel: string;
  expiresAt: string;
  sessionExpiresAt: string;
}

export interface ControllerInfo {
  id: string;
  deviceLabel: string;
  createdAt: string;
  expiresAt: string;
  lastSeenAt: string;
}

export type RemoteConnectionStatus =
  | 'disconnected'
  | 'connecting'
  | 'connected'
  | 'reconnecting'
  | 'error';
