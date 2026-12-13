import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import {
  Check,
  Copy,
  Eye,
  EyeOff,
  Loader2,
  PowerOff,
  ShieldAlert,
  Smartphone,
  Trash2,
  Users,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import type { ControllerInfo, RemoteConnectionStatus } from '../types/remote';

interface RemoteControlModalProps {
  isOpen: boolean;
  onClose: () => void;
  isConfigured: boolean;
  session: {
    sessionCode: string;
    pin: string;
    maxControllers: number;
    expiresAt: string;
  } | null;
  connectionStatus: RemoteConnectionStatus;
  controllers: ControllerInfo[];
  onlineControllerIds: string[];
  isLoading: boolean;
  error: string | null;
  onEnableRemote: (maxControllers: number) => void;
  onEndSession: () => void;
  onRevokeController: (controllerId: string) => void;
  onUpdateLimit: (maxControllers: number) => void;
}

export function RemoteControlModal({
  isOpen,
  onClose,
  isConfigured,
  session,
  connectionStatus,
  controllers,
  onlineControllerIds,
  isLoading,
  error,
  onEnableRemote,
  onEndSession,
  onRevokeController,
  onUpdateLimit,
}: RemoteControlModalProps) {
  const [showPin, setShowPin] = useState(true);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [selectedLimit, setSelectedLimit] = useState(1);

  const remoteUrl = session
    ? `${window.location.origin}/remote?session=${encodeURIComponent(session.sessionCode)}`
    : '';

  const handleCopyUrl = async () => {
    if (!remoteUrl) return;
    try {
      await navigator.clipboard.writeText(remoteUrl);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const connectedCount = onlineControllerIds.length;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg glass-panel rounded-2xl border border-[#00E5FF]/30 shadow-[0_24px_80px_rgba(0,0,0,0.85)] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 bg-[#0D1322] border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-[#00E5FF]/15 text-[#00E5FF]">
                  <Smartphone className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-display font-semibold text-base text-[#F8FAFC] leading-tight">
                    LINUX MASTERY REMOTE
                  </h2>
                  <p className="text-[11px] font-mono-code text-slate-400">
                    {session ? 'REMOTE CONTROL ENABLED' : 'Cross-Network Mobile Controller'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close remote control modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 space-y-5 max-h-[80vh] overflow-y-auto">
              {!isConfigured && (
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs">
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
                  <div>
                    <div className="font-semibold mb-1">Supabase Not Configured</div>
                    <p className="text-amber-200/80">
                      Set <code className="font-mono-code">VITE_SUPABASE_URL</code> and{' '}
                      <code className="font-mono-code">VITE_SUPABASE_PUBLISHABLE_KEY</code> to
                      enable cross-network remote control.
                    </p>
                  </div>
                </div>
              )}

              {error && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs">
                  {error}
                </div>
              )}

              {!session ? (
                <div className="space-y-4">
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Start a secure presentation session to control slides from your Android
                    phone over any Wi-Fi or 5G network.
                  </p>

                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 border border-white/10">
                    <div>
                      <div className="text-xs font-medium text-[#F8FAFC]">
                        Max Connected Controllers
                      </div>
                      <div className="text-[11px] text-slate-400">
                        Prevent unauthorized devices from pairing
                      </div>
                    </div>
                    <select
                      value={selectedLimit}
                      onChange={(e) => setSelectedLimit(Number(e.target.value))}
                      className="bg-[#080B12] border border-white/15 rounded-lg px-2.5 py-1.5 text-xs font-mono-code text-[#00E5FF] focus:outline-none focus:border-[#00E5FF]"
                    >
                      {[1, 2, 3, 5].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'device' : 'devices'}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    disabled={!isConfigured || isLoading}
                    onClick={() => onEnableRemote(selectedLimit)}
                    className="w-full py-3 px-4 rounded-xl font-display font-semibold text-sm bg-gradient-to-r from-[#00E5FF] to-[#8B5CF6] text-[#080B12] hover:opacity-95 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_25px_rgba(0,229,255,0.28)]"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Creating Secure Session...
                      </>
                    ) : (
                      <>
                        <Wifi className="w-4 h-4" />
                        Enable Remote Control
                      </>
                    )}
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  {/* QR + Session Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-5 items-center">
                    <div className="mx-auto sm:mx-0 p-3 rounded-2xl bg-white shadow-[0_0_30px_rgba(0,229,255,0.2)]">
                      <QRCodeSVG
                        value={remoteUrl}
                        size={148}
                        bgColor="#FFFFFF"
                        fgColor="#080B12"
                        level="M"
                      />
                    </div>

                    <div className="space-y-3">
                      <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                        <div className="text-[11px] font-mono-code uppercase tracking-wider text-slate-400">
                          Session ID
                        </div>
                        <div className="font-mono-code text-xl font-bold text-[#00E5FF] tracking-wider">
                          {session.sessionCode}
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                        <div>
                          <div className="text-[11px] font-mono-code uppercase tracking-wider text-slate-400">
                            Pairing PIN
                          </div>
                          <div className="font-mono-code text-xl font-bold text-[#8B5CF6] tracking-[0.22em]">
                            {showPin ? session.pin : '••••••'}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowPin((p) => !p)}
                          title={showPin ? 'Hide PIN on projector' : 'Show PIN'}
                          className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 cursor-pointer"
                        >
                          {showPin ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={handleCopyUrl}
                        className="w-full py-2 px-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono-code text-slate-300 flex items-center justify-center gap-2 cursor-pointer transition-colors"
                      >
                        {copiedUrl ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#22C55E]" />
                            <span className="text-[#22C55E]">Remote URL Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-[#00E5FF]" />
                            <span>Copy /remote Pairing Link</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Connection Status Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-[#0C111E] border border-white/10">
                    <div className="flex items-center gap-2 text-xs">
                      {connectionStatus === 'connected' ? (
                        <Wifi className="w-4 h-4 text-[#22C55E]" />
                      ) : (
                        <WifiOff className="w-4 h-4 text-amber-400" />
                      )}
                      <span className="text-slate-200 font-medium">
                        {connectionStatus !== 'connected'
                          ? 'Connecting to realtime channel...'
                          : connectedCount > 0
                          ? 'Mobile controller connected'
                          : 'Waiting for mobile controller...'}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono-code">
                      <Users className="w-3.5 h-3.5 text-[#00E5FF]" />
                      <span className="text-[#F8FAFC]">
                        Connected Controllers: {connectedCount} / {session.maxControllers}
                      </span>
                    </div>
                  </div>

                  {/* Controller Limit + Active Controllers */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono-code uppercase tracking-wider text-slate-400">
                        Paired Controllers
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-slate-400">Limit:</span>
                        <select
                          value={session.maxControllers}
                          onChange={(e) => onUpdateLimit(Number(e.target.value))}
                          className="bg-[#080B12] border border-white/15 rounded-md px-2 py-1 text-xs font-mono-code text-[#00E5FF] focus:outline-none"
                        >
                          {[1, 2, 3, 5, 10].map((n) => (
                            <option key={n} value={n}>
                              {n}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {controllers.length === 0 ? (
                      <div className="text-xs text-slate-500 p-3 rounded-xl border border-dashed border-white/10 text-center">
                        Scan the QR code on your phone and enter the 6-digit PIN to pair.
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {controllers.map((ctrl) => {
                          const isOnline = onlineControllerIds.includes(ctrl.id);
                          return (
                            <div
                              key={ctrl.id}
                              className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 border border-white/10"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span
                                  className={`w-2 h-2 rounded-full shrink-0 ${
                                    isOnline
                                      ? 'bg-[#22C55E] shadow-[0_0_8px_#22C55E]'
                                      : 'bg-slate-500'
                                  }`}
                                />
                                <div className="truncate">
                                  <div className="text-xs font-medium text-[#F8FAFC] truncate">
                                    {ctrl.deviceLabel}
                                  </div>
                                  <div className="text-[10px] font-mono-code text-slate-400">
                                    {isOnline ? 'Online' : 'Offline / Reconnecting'}
                                  </div>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => onRevokeController(ctrl.id)}
                                title="Revoke controller access"
                                className="px-2.5 py-1 rounded-lg text-xs text-red-300 hover:text-red-200 hover:bg-red-500/15 flex items-center gap-1 transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                Revoke
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* End Session */}
                  <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-3">
                    <span className="text-[11px] font-mono-code text-slate-500">
                      Press R anytime to toggle this panel
                    </span>
                    <button
                      type="button"
                      onClick={onEndSession}
                      className="px-3.5 py-2 rounded-xl text-xs font-medium bg-red-500/15 text-red-300 hover:bg-red-500/25 border border-red-500/30 flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <PowerOff className="w-3.5 h-3.5" />
                      End Session
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
