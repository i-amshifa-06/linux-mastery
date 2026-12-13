import { AnimatePresence, motion } from 'framer-motion';
import { X, LayoutGrid } from 'lucide-react';
import type { SlideDefinition } from '../types/slide';

interface OverviewModalProps {
  isOpen: boolean;
  slides: SlideDefinition[];
  currentIndex: number;
  onSelectSlide: (index: number) => void;
  onClose: () => void;
}

export function OverviewModal({
  isOpen,
  slides,
  currentIndex,
  onSelectSlide,
  onClose,
}: OverviewModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#080B12]/90 backdrop-blur-xl flex flex-col p-6 sm:p-10"
        >
          <div className="flex items-center justify-between max-w-7xl w-full mx-auto mb-6">
            <div className="flex items-center gap-3">
              <LayoutGrid className="w-5 h-5 text-[#00E5FF]" />
              <h3 className="font-display text-2xl font-bold text-[#F8FAFC]">
                Slide Overview
              </h3>
              <span className="text-xs font-mono-code text-slate-400 px-2.5 py-1 rounded-full bg-white/5 border border-white/10">
                16 Slides · 90m Workshop
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close overview"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="max-w-7xl w-full mx-auto flex-1 overflow-y-auto pr-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-8">
              {slides.map((slide, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => {
                      onSelectSlide(idx);
                      onClose();
                    }}
                    className={`text-left p-4 rounded-xl border transition-all cursor-pointer group ${
                      isActive
                        ? 'bg-[#00E5FF]/12 border-[#00E5FF] shadow-[0_0_25px_rgba(0,229,255,0.2)]'
                        : 'bg-[#0D121E]/80 border-white/10 hover:border-[#00E5FF]/50 hover:bg-[#111829]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className={`font-mono-code text-xs font-semibold px-2 py-0.5 rounded ${
                          isActive
                            ? 'bg-[#00E5FF] text-[#080B12]'
                            : 'bg-white/10 text-slate-300 group-hover:text-[#00E5FF]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[11px] font-mono-code text-slate-400">
                        ~{slide.durationMinutes}m
                      </span>
                    </div>
                    <div className="text-[11px] font-mono-code uppercase tracking-wider text-[#8B5CF6] mb-1">
                      {slide.section}
                    </div>
                    <div className="font-display font-semibold text-sm sm:text-base text-[#F8FAFC] line-clamp-2">
                      {slide.shortTitle}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
