import { useState } from 'react';
import { motion } from 'framer-motion';
import { SlideLayout } from '../components/SlideLayout';
import { InteractiveTerminal } from '../components/InteractiveTerminal';

interface NavCmd {
  cmd: string;
  purpose: string;
  example: string;
  output: string[];
  prompt?: string;
}

const navCommands: NavCmd[] = [
  {
    cmd: 'pwd',
    purpose: 'Print working directory (shows your current path).',
    example: 'pwd',
    output: ['/home/kali'],
  },
  {
    cmd: 'ls',
    purpose: 'List files and folders in the current directory.',
    example: 'ls',
    output: ['Desktop  Documents  Downloads  notes.txt'],
  },
  {
    cmd: 'ls -la',
    purpose: 'Detailed list including hidden dotfiles and permissions.',
    example: 'ls -la',
    output: [
      'drwxr-xr-x 5 kali kali 4096 Dec 12 10:00 .',
      '-rw-r--r-- 1 kali kali  220 Dec 10 09:15 .bashrc',
      'drwxr-xr-x 2 kali kali 4096 Dec 12 09:40 Documents',
    ],
  },
  {
    cmd: 'cd',
    purpose: 'Change directory to a target folder.',
    example: 'cd Documents && pwd',
    output: ['/home/kali/Documents'],
  },
  {
    cmd: 'cd ..',
    purpose: 'Move up one level to the parent directory.',
    example: 'cd .. && pwd',
    prompt: 'kali@linux:~/Documents$',
    output: ['/home/kali'],
  },
  {
    cmd: 'cd ~',
    purpose: 'Jump straight back to your home directory.',
    example: 'cd ~ && pwd',
    prompt: 'kali@linux:/etc$',
    output: ['/home/kali'],
  },
  {
    cmd: 'clear',
    purpose: 'Clear the terminal screen for a clean workspace.',
    example: 'clear',
    output: ['[Terminal screen cleared — prompt ready at top]'],
  },
];

export function Slide09Navigation() {
  const [active, setActive] = useState<NavCmd>(navCommands[0]);

  return (
    <SlideLayout
      badge="08 · Navigation"
      title="Basic Navigation Commands"
      subtitle="Click any command card to see its example and expected output."
      accentColor="green"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Command Cards */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {navCommands.map((item, idx) => {
            const isSelected = active.cmd === item.cmd;
            return (
              <motion.button
                key={item.cmd}
                type="button"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                onClick={() => setActive(item)}
                className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#22C55E]/12 border-[#22C55E] shadow-[0_0_20px_rgba(34,197,94,0.16)]'
                    : 'glass-card'
                } ${idx === navCommands.length - 1 ? 'sm:col-span-2' : ''}`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-mono-code text-lg font-bold text-[#22C55E]">
                    {item.cmd}
                  </span>
                  <span className="font-mono-code text-[11px] text-slate-400">
                    ex: {item.example.split(' && ')[0]}
                  </span>
                </div>
                <p className="text-sm text-slate-300/90 leading-snug">
                  {item.purpose}
                </p>
              </motion.button>
            );
          })}
        </div>

        {/* Details & Live Terminal */}
        <div className="lg:col-span-5 space-y-4">
          <div className="glass-panel rounded-2xl p-5 border border-[#22C55E]/30 space-y-2">
            <div className="text-xs font-mono-code uppercase tracking-widest text-[#22C55E]">
              Command Spotlight
            </div>
            <div className="font-mono-code text-2xl font-bold text-[#F8FAFC]">
              {active.cmd}
            </div>
            <p className="text-sm sm:text-base text-slate-300">{active.purpose}</p>
          </div>

          <InteractiveTerminal
            title="kali@linux: ~"
            steps={[
              {
                command: active.example,
                output: active.output,
                prompt: active.prompt,
              },
            ]}
            typingSpeedMs={30}
            className="min-h-[210px]"
          />
        </div>
      </div>
    </SlideLayout>
  );
}
