import { motion } from 'framer-motion';
import {
  User,
  AppWindow,
  Cpu,
  TerminalSquare,
  ArrowRight,
  Globe,
  Server,
  Lock,
  Code2,
} from 'lucide-react';
import { SlideLayout } from '../components/SlideLayout';

const points = [
  {
    icon: Globe,
    title: 'Open-Source Operating System',
    desc: 'Free to use, inspect, modify, and distribute worldwide.',
    color: 'text-[#00E5FF]',
  },
  {
    icon: Cpu,
    title: 'Powered by the Linux Kernel',
    desc: 'The core bridge managing CPU, memory, and hardware devices.',
    color: 'text-[#8B5CF6]',
  },
  {
    icon: Server,
    title: 'Runs Modern Infrastructure',
    desc: 'Powers servers, cloud computing, cybersecurity, and embedded systems.',
    color: 'text-[#22C55E]',
  },
  {
    icon: Code2,
    title: 'Command-Line Precision',
    desc: 'Provides fast, scriptable, and powerful terminal control.',
    color: 'text-[#00E5FF]',
  },
];

const layers = [
  { label: 'User', sub: 'Human Operator', icon: User, border: 'border-[#00E5FF]/50', bg: 'bg-[#00E5FF]/10', text: 'text-[#00E5FF]' },
  { label: 'Applications', sub: 'Browser, Tools, Shell', icon: AppWindow, border: 'border-[#8B5CF6]/50', bg: 'bg-[#8B5CF6]/10', text: 'text-[#8B5CF6]' },
  { label: 'Linux OS', sub: 'Kernel & System Calls', icon: TerminalSquare, border: 'border-[#22C55E]/60', bg: 'bg-[#22C55E]/12', text: 'text-[#22C55E]' },
  { label: 'Hardware', sub: 'CPU, RAM, Disk, NIC', icon: Lock, border: 'border-slate-500/50', bg: 'bg-slate-800/50', text: 'text-slate-200' },
];

export function Slide02WhatIsLinux() {
  return (
    <SlideLayout
      badge="01 · Foundations"
      title="What Is Linux?"
      subtitle="The open-source operating system backbone of the modern internet."
    >
      <div className="space-y-8">
        {/* Key Points Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {points.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="glass-card rounded-xl p-5 flex items-start gap-4"
              >
                <div className={`p-3 rounded-lg bg-white/5 border border-white/10 ${item.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F8FAFC]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm sm:text-base text-slate-300/90">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Architecture Flow Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="glass-panel rounded-2xl p-5 sm:p-6"
        >
          <div className="text-xs font-mono-code uppercase tracking-widest text-slate-400 mb-4 text-center">
            System Architecture Flow
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-2">
            {layers.map((layer, idx) => {
              const Icon = layer.icon;
              return (
                <div key={layer.label} className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto flex-1">
                  <div
                    className={`w-full rounded-xl p-4 border ${layer.border} ${layer.bg} flex flex-col items-center text-center`}
                  >
                    <Icon className={`w-6 h-6 mb-2 ${layer.text}`} />
                    <span className="font-display font-bold text-base sm:text-lg text-[#F8FAFC]">
                      {layer.label}
                    </span>
                    <span className="text-xs font-mono-code text-slate-400 mt-0.5">
                      {layer.sub}
                    </span>
                  </div>
                  {idx < layers.length - 1 && (
                    <ArrowRight className="w-5 h-5 text-[#00E5FF] shrink-0 rotate-90 sm:rotate-0" />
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
