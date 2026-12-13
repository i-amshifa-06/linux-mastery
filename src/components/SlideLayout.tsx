import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface SlideLayoutProps {
  badge: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  accentColor?: 'cyan' | 'purple' | 'green';
}

export function SlideLayout({
  badge,
  title,
  subtitle,
  children,
  accentColor = 'cyan',
}: SlideLayoutProps) {
  const badgeStyles = {
    cyan: 'text-[#00E5FF] border-[#00E5FF]/30 bg-[#00E5FF]/10',
    purple: 'text-[#8B5CF6] border-[#8B5CF6]/30 bg-[#8B5CF6]/10',
    green: 'text-[#22C55E] border-[#22C55E]/30 bg-[#22C55E]/10',
  }[accentColor];

  return (
    <div className="h-full w-full flex flex-col justify-between px-6 sm:px-12 lg:px-16 pt-6 sm:pt-8 pb-20 max-w-[1440px] mx-auto overflow-y-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="mb-5 sm:mb-7 shrink-0"
      >
        <div className="flex items-center gap-3 mb-2.5">
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-mono-code uppercase tracking-widest border ${badgeStyles}`}
          >
            {badge}
          </span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F8FAFC]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 text-base sm:text-lg text-slate-300/90 max-w-3xl">
            {subtitle}
          </p>
        )}
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col justify-center min-h-0">
        {children}
      </div>
    </div>
  );
}
