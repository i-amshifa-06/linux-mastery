import { motion } from 'framer-motion';
import { Shield, Terminal, Sparkles } from 'lucide-react';
import { InteractiveTerminal } from '../components/InteractiveTerminal';

const introTerminalSteps = [
  {
    command: 'whoami',
    output: 'cyber_explorer',
  },
  {
    command: 'uname -sr',
    output: 'Linux 6.8.11-kali-amd64',
  },
  {
    command: 'echo "Learn. Execute. Explore."',
    output: 'Learn. Execute. Explore.',
  },
];

export function Slide01Intro() {
  return (
    <div className="h-full w-full flex flex-col justify-center px-6 sm:px-12 lg:px-16 pb-16 max-w-[1440px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Hero */}
        <div className="lg:col-span-7 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#00E5FF]/10 border border-[#00E5FF]/30 text-[#00E5FF] font-mono-code text-xs sm:text-sm tracking-wider uppercase"
          >
            <Shield className="w-4 h-4" />
            <span>Live Interactive Workshop · 90 Minutes</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-[#F8FAFC]"
          >
            LINUX{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] via-[#8B5CF6] to-[#22C55E] text-glow-cyan">
              FUNDAMENTALS
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28 }}
            className="text-xl sm:text-2xl lg:text-3xl font-medium text-slate-200"
          >
            Your First Step Into The World Of Linux
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl glass-panel border border-[#22C55E]/35 glow-green">
              <Sparkles className="w-4 h-4 text-[#22C55E]" />
              <span className="font-mono-code text-base sm:text-lg font-semibold tracking-wide text-[#22C55E]">
                Learn. Execute. Explore.
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs sm:text-sm font-mono-code text-slate-400">
              <Terminal className="w-4 h-4 text-[#8B5CF6]" />
              <span>Press Space or → to begin</span>
            </div>
          </motion.div>
        </div>

        {/* Right Animated Terminal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.3 }}
          className="lg:col-span-5 relative"
        >
          <div className="absolute -inset-2 bg-gradient-to-r from-[#00E5FF]/20 via-[#8B5CF6]/20 to-[#22C55E]/20 rounded-2xl blur-xl opacity-75 pointer-events-none" />
          <InteractiveTerminal
            title="kali@linux: ~/welcome"
            steps={introTerminalSteps}
            typingSpeedMs={42}
            className="relative min-h-[290px]"
          />
        </motion.div>
      </div>
    </div>
  );
}
