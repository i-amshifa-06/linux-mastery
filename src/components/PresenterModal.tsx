import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  Mic,
  RotateCcw,
  X,
} from 'lucide-react';
import type { SlideDefinition } from '../types/slide';

interface PresenterModalProps {
  isOpen: boolean;
  slides: SlideDefinition[];
  currentIndex: number;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
}

export function PresenterModal({
  isOpen,
  slides,
  currentIndex,
  onPrev,
  onNext,
  onClose,
}: PresenterModalProps) {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (totalSeconds: number) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return [hrs, mins, secs]
      .map((v) => String(v).padStart(2, '0'))
      .join(':');
  };

  const currentSlide = slides[currentIndex];
  const nextSlide = slides[currentIndex + 1];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.22 }}
          className="fixed bottom-16 right-4 sm:right-6 z-40 w-[calc(100vw-2rem)] sm:w-[440px] glass-panel rounded-2xl border border-[#8B5CF6]/40 shadow-[0_24px_60px_rgba(0,0,0,0.85)] overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#111626] border-b border-white/10">
            <div className="flex items-center gap-2">
              <Mic className="w-4 h-4 text-[#8B5CF6]" />
              <span className="font-display font-semibold text-sm text-[#F8FAFC]">
                Presenter Mode
              </span>
              <span className="text-xs font-mono-code text-slate-400">
                Slide {currentIndex + 1}/{slides.length}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 font-mono-code text-xs text-[#00E5FF] bg-[#00E5FF]/10 px-2.5 py-1 rounded-md border border-[#00E5FF]/20">
                <Clock className="w-3.5 h-3.5" />
                <span>{formatTime(elapsedSeconds)}</span>
              </div>
              <button
                type="button"
                onClick={() => setElapsedSeconds(0)}
                title="Reset session timer"
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="text-slate-400 hover:text-white cursor-pointer"
                aria-label="Close presenter mode"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Notes */}
          <div className="p-4 space-y-4 max-h-[52vh] overflow-y-auto">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono-code uppercase tracking-wider text-[#00E5FF]">
                  Talking Points
                </span>
                <span className="text-xs font-mono-code text-slate-400">
                  Suggested: ~{currentSlide.durationMinutes} min
                </span>
              </div>
              <ul className="space-y-2 text-sm text-slate-200 leading-relaxed">
                {currentSlide.presenterNotes.map((note, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#22C55E] font-mono-code mt-0.5">›</span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            {nextSlide && (
              <div className="pt-3 border-t border-white/10">
                <div className="text-[11px] font-mono-code uppercase tracking-wider text-slate-400 mb-1">
                  Up Next (Slide {currentIndex + 2})
                </div>
                <div className="text-sm font-medium text-[#F8FAFC]">
                  {nextSlide.shortTitle}
                </div>
              </div>
            )}
          </div>

          {/* Quick Nav Footer */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-[#0C101B] border-t border-white/10">
            <button
              type="button"
              onClick={onPrev}
              disabled={currentIndex === 0}
              className="flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>
            <span className="text-[11px] font-mono-code text-slate-500">
              Press P to toggle
            </span>
            <button
              type="button"
              onClick={onNext}
              disabled={currentIndex === slides.length - 1}
              className="flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#00E5FF]/15 text-[#00E5FF] hover:bg-[#00E5FF]/25 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
