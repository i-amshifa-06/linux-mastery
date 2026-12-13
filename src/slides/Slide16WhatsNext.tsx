import { motion } from 'framer-motion';
import { Award, ArrowRight, Terminal, ShieldCheck, Network, Code2, Server, Lock } from 'lucide-react';

const roadmap = [
  { step: '01', title: 'Linux Fundamentals', icon: Terminal, active: true },
  { step: '02', title: 'Linux Administration', icon: Server, active: false },
  { step: '03', title: 'Networking Fundamentals', icon: Network, active: false },
  { step: '04', title: 'Bash Scripting', icon: Code2, active: false },
  { step: '05', title: 'Linux Security', icon: Lock, active: false },
  { step: '06', title: 'Cybersecurity & Ethical Hacking', icon: ShieldCheck, active: false },
];

export function Slide16WhatsNext() {
  return (
    <div className="h-full w-full flex flex-col justify-center px-6 sm:px-12 lg:px-16 pb-16 max-w-[1440px] mx-auto overflow-y-auto">
      <div className="space-y-8">
        {/* Top Celebration Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="text-center space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#22C55E]/15 border border-[#22C55E]/40 text-[#22C55E] font-mono-code text-xs uppercase tracking-widest">
            <Award className="w-4 h-4" />
            <span>Mission Accomplished</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F8FAFC]">
            YOU HAVE ENTERED THE{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] via-[#8B5CF6] to-[#22C55E] text-glow-cyan">
              LINUX WORLD.
            </span>
          </h2>
        </motion.div>

        {/* 6-Step Learning Roadmap */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {roadmap.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, delay: 0.1 + idx * 0.07 }}
                className={`rounded-2xl p-5 flex items-center justify-between gap-4 border ${
                  item.active
                    ? 'bg-gradient-to-r from-[#22C55E]/15 to-[#00E5FF]/10 border-[#22C55E] glow-green'
                    : 'glass-card'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`h-11 w-11 rounded-xl flex items-center justify-center font-mono-code font-bold text-sm shrink-0 ${
                      item.active
                        ? 'bg-[#22C55E] text-[#080B12]'
                        : 'bg-white/8 text-[#00E5FF] border border-white/10'
                    }`}
                  >
                    {item.step}
                  </div>
                  <div>
                    <div className="font-display font-bold text-base sm:text-lg text-[#F8FAFC]">
                      {item.title}
                    </div>
                    <div className="text-xs font-mono-code text-slate-400">
                      {item.active ? 'Completed Today' : 'Next Milestone'}
                    </div>
                  </div>
                </div>
                <Icon
                  className={`w-5 h-5 shrink-0 ${
                    item.active ? 'text-[#22C55E]' : 'text-slate-400'
                  }`}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Final Quote & Thank You */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.55 }}
          className="glass-panel rounded-2xl p-6 sm:p-8 text-center border border-[#8B5CF6]/35 space-y-4"
        >
          <blockquote className="font-display text-xl sm:text-2xl lg:text-3xl font-semibold text-[#F8FAFC] max-w-4xl mx-auto leading-snug">
            “Don&apos;t just learn commands.{' '}
            <span className="text-[#00E5FF]">
              Understand what happens behind every command.
            </span>
            ”
          </blockquote>

          <div className="flex items-center justify-center gap-2 text-sm sm:text-base font-mono-code text-[#22C55E] pt-1">
            <span>Thank you for joining Linux Fundamentals!</span>
            <ArrowRight className="w-4 h-4" />
            <span className="text-slate-300">Q&amp;A Open</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
