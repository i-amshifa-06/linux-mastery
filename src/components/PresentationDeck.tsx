import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Mic,
  Smartphone,
  Terminal,
} from 'lucide-react';
import type { SlideDefinition } from '../types/slide';
import { usePresenterRemote } from '../hooks/usePresenterRemote';
import { CyberBackground } from './CyberBackground';
import { OverviewModal } from './OverviewModal';
import { PresenterModal } from './PresenterModal';
import { RemoteControlModal } from './RemoteControlModal';

interface PresentationDeckProps {
  slides: SlideDefinition[];
}

const slideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 40 : -40,
    scale: 0.98,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -40 : 40,
    scale: 0.98,
  }),
};

export function PresentationDeck({ slides }: PresentationDeckProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isOverviewOpen, setIsOverviewOpen] = useState(false);
  const [isPresenterOpen, setIsPresenterOpen] = useState(false);
  const [isRemoteModalOpen, setIsRemoteModalOpen] = useState(false);
  const [isBlackScreen, setIsBlackScreen] = useState(false);

  const totalSlides = slides.length;
  const currentSlide = slides[currentIndex];
  const progressPercent = ((currentIndex + 1) / totalSlides) * 100;

  const goToSlide = useCallback(
    (index: number) => {
      if (index < 0 || index >= totalSlides || index === currentIndex) return;
      setDirection(index > currentIndex ? 1 : -1);
      setCurrentIndex(index);
    },
    [currentIndex, totalSlides]
  );

  const nextSlide = useCallback(() => {
    if (currentIndex < totalSlides - 1) {
      setDirection(1);
      setCurrentIndex((prev) => prev + 1);
    }
  }, [currentIndex, totalSlides]);

  const prevSlide = useCallback(() => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen errors if blocked by browser policy
    }
  }, []);

  const toggleBlackScreen = useCallback(() => {
    setIsBlackScreen((prev) => !prev);
  }, []);

  const remote = usePresenterRemote({
    currentIndex,
    totalSlides,
    slideTitle: currentSlide.title,
    slideShortTitle: currentSlide.shortTitle,
    isBlackScreen,
    isFullscreen,
    onNextSlide: nextSlide,
    onPrevSlide: prevSlide,
    onGoToSlide: goToSlide,
    onToggleBlackScreen: toggleBlackScreen,
    onRequestFullscreen: toggleFullscreen,
  });

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'Escape') {
        if (isBlackScreen) {
          setIsBlackScreen(false);
          return;
        }
        if (isRemoteModalOpen) {
          setIsRemoteModalOpen(false);
          return;
        }
        if (isOverviewOpen) {
          setIsOverviewOpen(false);
          return;
        }
        if (isPresenterOpen) {
          setIsPresenterOpen(false);
          return;
        }
        return;
      }

      if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        setIsRemoteModalOpen((prev) => !prev);
        return;
      }

      if (e.key === 'b' || e.key === 'B') {
        e.preventDefault();
        toggleBlackScreen();
        return;
      }

      if (e.key === 'g' || e.key === 'G' || e.key === 'o' || e.key === 'O') {
        e.preventDefault();
        setIsOverviewOpen((prev) => !prev);
        return;
      }

      if (e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        setIsPresenterOpen((prev) => !prev);
        return;
      }

      if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
        return;
      }

      if (isOverviewOpen) return;

      if (
        e.key === 'ArrowRight' ||
        e.key === 'ArrowDown' ||
        e.key === 'PageDown' ||
        e.key === ' '
      ) {
        e.preventDefault();
        nextSlide();
      } else if (
        e.key === 'ArrowLeft' ||
        e.key === 'ArrowUp' ||
        e.key === 'PageUp'
      ) {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(totalSlides - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isBlackScreen,
    isRemoteModalOpen,
    isOverviewOpen,
    isPresenterOpen,
    nextSlide,
    prevSlide,
    goToSlide,
    totalSlides,
    toggleFullscreen,
    toggleBlackScreen,
  ]);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#080B12] text-[#F8FAFC] select-none">
      <CyberBackground />

      {/* Top Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-40 h-1 bg-white/5">
        <motion.div
          className="h-full bg-gradient-to-r from-[#00E5FF] via-[#8B5CF6] to-[#22C55E]"
          initial={false}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        />
      </div>

      {/* Main Slide Stage */}
      <main className="relative z-10 h-full w-full">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentSlide.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              duration: 0.38,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="h-full w-full"
          >
            {currentSlide.render()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Minimal HUD */}
      <footer className="fixed bottom-0 left-0 right-0 z-30 px-4 sm:px-8 py-3 pointer-events-none">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
          {/* Left: Brand + Slide Counter */}
          <div className="pointer-events-auto flex items-center gap-3 glass-panel px-3.5 py-2 rounded-xl">
            <div className="flex items-center gap-2 text-[#00E5FF]">
              <Terminal className="w-4 h-4" />
              <span className="hidden md:inline font-mono-code text-xs font-semibold tracking-wider uppercase">
                Linux Mastery
              </span>
            </div>
            <span className="hidden md:inline text-white/15">|</span>
            <span className="font-mono-code text-xs sm:text-sm font-semibold text-[#F8FAFC]">
              {String(currentIndex + 1).padStart(2, '0')}
              <span className="text-slate-500">
                {' '}
                / {String(totalSlides).padStart(2, '0')}
              </span>
            </span>
            <span className="hidden sm:inline text-xs text-slate-400 truncate max-w-[220px]">
              · {currentSlide.shortTitle}
            </span>
          </div>

          {/* Center: Quick Progress Dots (Desktop) */}
          <div className="pointer-events-auto hidden lg:flex items-center gap-1.5 glass-panel px-3 py-2 rounded-xl">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => goToSlide(idx)}
                title={`Slide ${idx + 1}: ${slide.shortTitle}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === currentIndex
                    ? 'w-6 bg-[#00E5FF] shadow-[0_0_10px_rgba(0,229,255,0.6)]'
                    : idx < currentIndex
                    ? 'w-2 bg-[#8B5CF6]/70 hover:bg-[#8B5CF6]'
                    : 'w-2 bg-white/15 hover:bg-white/35'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Right: Controls */}
          <div className="pointer-events-auto flex items-center gap-1.5 glass-panel px-2.5 py-1.5 rounded-xl">
            <button
              type="button"
              onClick={prevSlide}
              disabled={currentIndex === 0}
              title="Previous Slide (Left Arrow)"
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={nextSlide}
              disabled={currentIndex === totalSlides - 1}
              title="Next Slide (Right Arrow / Space)"
              className="p-2 rounded-lg text-slate-300 hover:text-[#00E5FF] hover:bg-[#00E5FF]/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
              aria-label="Next slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <span className="h-4 w-px bg-white/10 mx-1" />

            <button
              type="button"
              onClick={() => setIsOverviewOpen((prev) => !prev)}
              title="Slide Overview (G)"
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                isOverviewOpen
                  ? 'text-[#00E5FF] bg-[#00E5FF]/15'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
              aria-label="Toggle slide overview"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsPresenterOpen((prev) => !prev)}
              title="Presenter Mode (P)"
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                isPresenterOpen
                  ? 'text-[#8B5CF6] bg-[#8B5CF6]/20'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
              aria-label="Toggle presenter mode"
            >
              <Mic className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsRemoteModalOpen((prev) => !prev)}
              title="Mobile Remote Control (R)"
              className={`relative p-2 rounded-lg transition-colors cursor-pointer ${
                isRemoteModalOpen
                  ? 'text-[#00E5FF] bg-[#00E5FF]/15'
                  : remote.session
                  ? 'text-[#00E5FF] hover:bg-[#00E5FF]/10'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
              aria-label="Toggle mobile remote control"
            >
              <Smartphone className="w-4 h-4" />
              {remote.session && (
                <span
                  className={`absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full ${
                    remote.onlineControllerIds.length > 0
                      ? 'bg-[#22C55E] shadow-[0_0_6px_#22C55E]'
                      : 'bg-[#00E5FF]'
                  }`}
                />
              )}
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              title={isFullscreen ? 'Exit Fullscreen (Esc)' : 'Fullscreen (F)'}
              className="p-2 rounded-lg text-slate-300 hover:text-[#22C55E] hover:bg-[#22C55E]/10 transition-colors cursor-pointer"
              aria-label="Toggle fullscreen"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </footer>

      <OverviewModal
        isOpen={isOverviewOpen}
        slides={slides}
        currentIndex={currentIndex}
        onSelectSlide={goToSlide}
        onClose={() => setIsOverviewOpen(false)}
      />

      <PresenterModal
        isOpen={isPresenterOpen}
        slides={slides}
        currentIndex={currentIndex}
        onPrev={prevSlide}
        onNext={nextSlide}
        onClose={() => setIsPresenterOpen(false)}
      />

      <RemoteControlModal
        isOpen={isRemoteModalOpen}
        onClose={() => setIsRemoteModalOpen(false)}
        isConfigured={remote.isConfigured}
        session={remote.session}
        connectionStatus={remote.connectionStatus}
        controllers={remote.controllers}
        onlineControllerIds={remote.onlineControllerIds}
        isLoading={remote.isLoading}
        error={remote.error}
        onEnableRemote={remote.enableRemote}
        onEndSession={remote.endSession}
        onRevokeController={remote.revokeController}
        onUpdateLimit={remote.updateControllerLimit}
      />

      {/* Controller Connection Toast */}
      <AnimatePresence>
        {remote.notification && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            className="fixed top-4 right-4 z-50 glass-panel px-3.5 py-2 rounded-xl border border-[#00E5FF]/35 text-xs font-mono-code text-[#F8FAFC] flex items-center gap-2 shadow-[0_12px_35px_rgba(0,0,0,0.75)]"
          >
            <span className="w-2 h-2 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]" />
            <span>{remote.notification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Black Screen Overlay (press B or Esc or remote Black Screen to exit) */}
      <AnimatePresence>
        {isBlackScreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsBlackScreen(false)}
            className="fixed inset-0 z-[60] bg-black cursor-none"
            title="Black Screen Mode (Press B or Esc to return)"
          />
        )}
      </AnimatePresence>
    </div>
  );
}
