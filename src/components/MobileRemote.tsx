import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Layers,
  Loader2,
  LogOut,
  Maximize2,
  MonitorOff,
  RefreshCw,
  ShieldAlert,
  Smartphone,
  Terminal,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import type { SlideDefinition } from '../types/slide';
import { useMobileRemote } from '../hooks/useMobileRemote';

interface MobileRemoteProps {
  slides: SlideDefinition[];
}

function getInitialSessionFromUrl(): string {
  try {
    const params = new URLSearchParams(window.location.search);
    return (params.get('session') ?? '').trim().toUpperCase();
  } catch {
    return '';
  }
}

function getDefaultDeviceLabel(): string {
  const ua = navigator.userAgent;
  if (/Android/i.test(ua)) return 'Android Phone';
  if (/iPhone|iPad/i.test(ua)) return 'iOS Device';
  return 'Mobile Remote';
}

export function MobileRemote({ slides }: MobileRemoteProps) {
  const remote = useMobileRemote(slides.length);
  const [sessionCode, setSessionCode] = useState<string>(getInitialSessionFromUrl);
  const [pin, setPin] = useState('');
  const [deviceLabel, setDeviceLabel] = useState<string>(getDefaultDeviceLabel);
  const [isSlideDrawerOpen, setIsSlideDrawerOpen] = useState(false);

  const vibrate = () => {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(15);
    }
  };

  const handlePairSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await remote.pair(sessionCode, pin, deviceLabel);
  };

  const progressPercent = ((remote.currentIndex + 1) / remote.totalSlides) * 100;

  return (
    <div className="h-[100dvh] w-full overflow-y-auto bg-[#080B12] text-[#F8FAFC] flex flex-col relative">
      {/* Subtle Neon Ambient Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-28 -left-24 w-72 h-72 rounded-full bg-[#00E5FF]/10 blur-3xl" />
        <div className="absolute -bottom-28 -right-24 w-72 h-72 rounded-full bg-[#8B5CF6]/15 blur-3xl" />
      </div>

      {/* Top Header */}
      <header className="relative z-10 px-4 pt-4 pb-3 border-b border-white/10 bg-[#080B12]/80 backdrop-blur-md">
        <div className="max-w-md mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#00E5FF]/15 text-[#00E5FF] border border-[#00E5FF]/25">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <div className="font-display font-bold text-sm tracking-wide text-[#F8FAFC]">
                LINUX MASTERY REMOTE
              </div>
              <div className="text-[11px] font-mono-code text-slate-400">
                {remote.isPaired && remote.controllerSession
                  ? remote.controllerSession.sessionCode
                  : 'Cross-Network Controller'}
              </div>
            </div>
          </div>

          {remote.isPaired ? (
            <button
              type="button"
              onClick={() => void remote.disconnect()}
              className="px-3 py-1.5 rounded-xl bg-red-500/15 text-red-300 border border-red-500/25 text-xs font-medium flex items-center gap-1.5 active:scale-95 transition-transform cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Disconnect
            </button>
          ) : (
            <a
              href="/"
              className="px-3 py-1.5 rounded-xl bg-white/5 text-slate-300 border border-white/10 text-xs font-medium flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Slides
            </a>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col justify-between p-4 max-w-md w-full mx-auto gap-4">
        {!remote.isConfigured && (
          <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
            <div>
              Supabase environment variables are missing. Configure{' '}
              <code className="font-mono-code">VITE_SUPABASE_URL</code> and{' '}
              <code className="font-mono-code">VITE_SUPABASE_PUBLISHABLE_KEY</code>.
            </div>
          </div>
        )}

        {remote.error && (
          <div className="p-3.5 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs leading-relaxed">
            {remote.error}
          </div>
        )}

        {!remote.isPaired ? (
          /* PAIRING FORM */
          <form
            onSubmit={handlePairSubmit}
            className="my-auto glass-panel rounded-3xl p-5 border border-[#8B5CF6]/30 space-y-4 shadow-[0_20px_60px_rgba(0,0,0,0.7)]"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-[#8B5CF6]/15 text-[#8B5CF6] border border-[#8B5CF6]/25">
                <Smartphone className="w-5 h-5" />
              </div>
              <div>
                <h1 className="font-display font-semibold text-base text-[#F8FAFC]">
                  Pair With Presentation
                </h1>
                <p className="text-xs text-slate-400">
                  Enter the Session ID and 6-digit PIN from the laptop
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-slate-400 mb-1.5">
                  Session ID
                </label>
                <input
                  type="text"
                  value={sessionCode}
                  onChange={(e) => setSessionCode(e.target.value.toUpperCase())}
                  placeholder="LM-XXXXXX"
                  maxLength={9}
                  required
                  className="w-full px-4 py-3 rounded-2xl bg-[#0B101B] border border-white/15 focus:border-[#00E5FF] focus:outline-none font-mono-code text-base tracking-widest text-[#00E5FF] uppercase"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-slate-400 mb-1.5">
                  6-Digit Pairing PIN
                </label>
                <input
                  type="tel"
                  inputMode="numeric"
                  pattern="\d{6}"
                  autoComplete="one-time-code"
                  value={pin}
                  onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="000000"
                  maxLength={6}
                  required
                  className="w-full px-4 py-3 rounded-2xl bg-[#0B101B] border border-white/15 focus:border-[#8B5CF6] focus:outline-none font-mono-code text-xl tracking-[0.35em] text-[#F8FAFC] text-center"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono-code uppercase tracking-wider text-slate-400 mb-1.5">
                  Device Name (Optional)
                </label>
                <input
                  type="text"
                  value={deviceLabel}
                  onChange={(e) => setDeviceLabel(e.target.value)}
                  maxLength={32}
                  placeholder="Android Phone"
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#0B101B] border border-white/15 focus:border-[#00E5FF] focus:outline-none text-sm text-slate-200"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={!remote.isConfigured || remote.isPairing}
              className="w-full py-3.5 px-4 rounded-2xl font-display font-semibold text-base bg-gradient-to-r from-[#00E5FF] to-[#8B5CF6] text-[#080B12] active:scale-[0.98] disabled:opacity-40 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_25px_rgba(0,229,255,0.28)]"
            >
              {remote.isPairing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Connecting...
                </>
              ) : (
                <>
                  <Wifi className="w-5 h-5" />
                  Connect Remote
                </>
              )}
            </button>
          </form>
        ) : (
          /* ACTIVE REMOTE CONTROLLER */
          <>
            {/* Status + Current Slide Card */}
            <div className="space-y-3">
              <div className="flex items-center justify-between px-3.5 py-2.5 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-2 text-xs font-medium">
                  {remote.connectionStatus === 'connected' ? (
                    <>
                      <Wifi className="w-4 h-4 text-[#22C55E]" />
                      <span className="text-[#22C55E]">
                        {remote.presenterOnline
                          ? 'Connected ✓'
                          : 'Channel Ready (Waiting for laptop...)'}
                      </span>
                    </>
                  ) : (
                    <>
                      <WifiOff className="w-4 h-4 text-amber-400" />
                      <span className="text-amber-300">Reconnecting...</span>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => void remote.syncState()}
                  title="Sync slide state"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-[#00E5FF] active:scale-90 transition-transform cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Slide Counter Card */}
              <div className="glass-panel rounded-3xl p-5 border border-[#00E5FF]/25 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono-code uppercase tracking-wider text-slate-400">
                    Current Slide
                  </span>
                  <div className="flex items-center gap-1.5">
                    {remote.isBlackScreen && (
                      <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-[10px] font-mono-code border border-amber-500/30">
                        BLACKOUT
                      </span>
                    )}
                    {remote.isFullscreen && (
                      <span className="px-2 py-0.5 rounded-md bg-[#22C55E]/15 text-[#22C55E] text-[10px] font-mono-code border border-[#22C55E]/25">
                        FULLSCREEN
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="font-mono-code text-4xl font-bold text-[#00E5FF]">
                    {String(remote.currentIndex + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono-code text-xl text-slate-500">
                    / {String(remote.totalSlides).padStart(2, '0')}
                  </span>
                </div>

                <div className="text-sm font-medium text-[#F8FAFC] truncate">
                  {remote.slideTitle}
                </div>

                <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#00E5FF] via-[#8B5CF6] to-[#22C55E] transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Primary Thumb Controls */}
            <div className="space-y-3 my-auto">
              <button
                type="button"
                disabled={remote.currentIndex >= remote.totalSlides - 1}
                onClick={() => {
                  vibrate();
                  void remote.nextSlide();
                }}
                className="w-full py-7 px-6 rounded-3xl bg-gradient-to-br from-[#00E5FF] to-[#8B5CF6] text-[#080B12] font-display font-bold text-xl tracking-wide flex items-center justify-center gap-3 active:scale-[0.97] disabled:opacity-35 disabled:cursor-not-allowed transition-transform shadow-[0_0_35px_rgba(0,229,255,0.28)] cursor-pointer"
              >
                <span>NEXT SLIDE</span>
                <ChevronRight className="w-7 h-7" />
              </button>

              <button
                type="button"
                disabled={remote.currentIndex <= 0}
                onClick={() => {
                  vibrate();
                  void remote.prevSlide();
                }}
                className="w-full py-5 px-6 rounded-3xl glass-panel border border-white/15 text-[#F8FAFC] font-display font-semibold text-lg flex items-center justify-center gap-2.5 active:scale-[0.97] disabled:opacity-35 disabled:cursor-not-allowed transition-transform cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6 text-[#00E5FF]" />
                <span>PREVIOUS</span>
              </button>
            </div>

            {/* Secondary Controls */}
            <div className="grid grid-cols-3 gap-2.5 pb-2">
              <button
                type="button"
                onClick={() => {
                  vibrate();
                  void remote.toggleBlackScreen();
                }}
                className={`py-3.5 px-2 rounded-2xl border text-xs font-medium flex flex-col items-center justify-center gap-1.5 active:scale-95 transition-all cursor-pointer ${
                  remote.isBlackScreen
                    ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                    : 'bg-white/5 border-white/10 text-slate-300'
                }`}
              >
                <MonitorOff className="w-4 h-4" />
                <span>Black Screen</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  vibrate();
                  void remote.requestFullscreen();
                }}
                className="py-3.5 px-2 rounded-2xl bg-white/5 border border-white/10 text-slate-300 text-xs font-medium flex flex-col items-center justify-center gap-1.5 active:scale-95 transition-transform cursor-pointer"
              >
                <Maximize2 className="w-4 h-4 text-[#22C55E]" />
                <span>Fullscreen</span>
              </button>

              <button
                type="button"
                onClick={() => setIsSlideDrawerOpen(true)}
                className="py-3.5 px-2 rounded-2xl bg-white/5 border border-white/10 text-slate-300 text-xs font-medium flex flex-col items-center justify-center gap-1.5 active:scale-95 transition-transform cursor-pointer"
              >
                <Layers className="w-4 h-4 text-[#8B5CF6]" />
                <span>Go To Slide</span>
              </button>
            </div>
          </>
        )}
      </main>

      {/* Slide Jump Drawer */}
      <AnimatePresence>
        {isSlideDrawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end justify-center"
            onClick={() => setIsSlideDrawerOpen(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md max-h-[75dvh] rounded-t-3xl bg-[#0D1322] border-t border-[#8B5CF6]/40 flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                <span className="font-display font-semibold text-sm text-[#F8FAFC]">
                  Jump to Slide ({remote.totalSlides})
                </span>
                <button
                  type="button"
                  onClick={() => setIsSlideDrawerOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-3 space-y-1.5 overflow-y-auto">
                {slides.map((slide, idx) => {
                  const isCurrent = idx === remote.currentIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => {
                        vibrate();
                        void remote.goToSlide(idx);
                        setIsSlideDrawerOpen(false);
                      }}
                      className={`w-full px-3.5 py-3 rounded-2xl text-left flex items-center gap-3 transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-[#00E5FF]/15 border border-[#00E5FF]/40 text-[#F8FAFC]'
                          : 'bg-white/5 border border-transparent hover:bg-white/10 text-slate-300'
                      }`}
                    >
                      <span
                        className={`font-mono-code text-xs font-bold px-2 py-1 rounded-lg ${
                          isCurrent
                            ? 'bg-[#00E5FF] text-[#080B12]'
                            : 'bg-white/10 text-slate-400'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-medium truncate">{slide.title}</div>
                        <div className="text-[11px] font-mono-code text-slate-400">
                          {slide.section}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default MobileRemote;
