import { motion } from 'framer-motion';
import {
  User,
  Monitor,
  Terminal,
  Cpu,
  HardDrive,
  ArrowRight,
} from 'lucide-react';
import { SlideLayout } from '../components/SlideLayout';

const concepts = [
  {
    title: 'Terminal',
    tag: 'The Window',
    desc: 'A text-based interface (e.g., GNOME Terminal, Konsole) that accepts your keyboard input and displays output.',
    color: 'border-[#00E5FF]/40 text-[#00E5FF]',
  },
  {
    title: 'Shell',
    tag: 'The Interpreter',
    desc: 'A program (like Bash or Zsh) that reads your typed commands, translates them, and asks the OS to run them.',
    color: 'border-[#8B5CF6]/40 text-[#8B5CF6]',
  },
  {
    title: 'Command',
    tag: 'The Instruction',
    desc: 'A specific executable or built-in keyword (like ls, pwd, mkdir) telling the shell what action to perform.',
    color: 'border-[#22C55E]/40 text-[#22C55E]',
  },
];

const pipeline = [
  { label: 'User', sub: 'Types command', icon: User, accent: 'text-[#00E5FF] border-[#00E5FF]/40 bg-[#00E5FF]/10' },
  { label: 'Terminal', sub: 'Captures text', icon: Monitor, accent: 'text-sky-300 border-sky-400/40 bg-sky-400/10' },
  { label: 'Shell', sub: 'Parses & runs', icon: Terminal, accent: 'text-[#8B5CF6] border-[#8B5CF6]/40 bg-[#8B5CF6]/10' },
  { label: 'Kernel', sub: 'Executes syscall', icon: Cpu, accent: 'text-[#22C55E] border-[#22C55E]/40 bg-[#22C55E]/10' },
  { label: 'Hardware', sub: 'CPU / Disk / RAM', icon: HardDrive, accent: 'text-slate-200 border-slate-500/40 bg-slate-800/60' },
];

export function Slide06TerminalShell() {
  return (
    <SlideLayout
      badge="05 · Core Concepts"
      title="Understanding the Linux Terminal"
      subtitle="How a simple keystroke travels from your fingers to the hardware."
    >
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {concepts.map((c, idx) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className={`glass-card rounded-2xl p-6 border-t-2 ${c.color}`}
            >
              <div className="font-mono-code text-xs uppercase tracking-widest opacity-80 mb-2">
                {c.tag}
              </div>
              <h3 className="font-display text-2xl font-bold text-[#F8FAFC] mb-2">
                {c.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed">
                {c.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* 5-step pipeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass-panel rounded-2xl p-6"
        >
          <div className="text-xs font-mono-code uppercase tracking-widest text-slate-400 mb-5 text-center">
            Command Execution Pipeline
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-2.5">
            {pipeline.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={step.label} className="flex flex-col md:flex-row items-center gap-2.5 w-full md:w-auto flex-1">
                  <div
                    className={`w-full rounded-xl p-4 border flex flex-col items-center text-center ${step.accent}`}
                  >
                    <Icon className="w-6 h-6 mb-2" />
                    <span className="font-display font-bold text-base sm:text-lg text-[#F8FAFC]">
                      {step.label}
                    </span>
                    <span className="text-xs font-mono-code text-slate-300/80 mt-0.5">
                      {step.sub}
                    </span>
                  </div>
                  {idx < pipeline.length - 1 && (
                    <ArrowRight className="w-5 h-5 text-[#00E5FF] shrink-0 rotate-90 md:rotate-0" />
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
