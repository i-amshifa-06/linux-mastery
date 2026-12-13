import { useState } from 'react';
import { motion } from 'framer-motion';
import { Folder, FolderOpen, ChevronRight } from 'lucide-react';
import { SlideLayout } from '../components/SlideLayout';

interface DirNode {
  path: string;
  label: string;
  purpose: string;
  example: string;
  color: string;
}

const directories: DirNode[] = [
  {
    path: '/',
    label: 'Root directory',
    purpose: 'The top-level parent of the entire Linux filesystem hierarchy.',
    example: 'cd /',
    color: 'text-[#00E5FF]',
  },
  {
    path: '/home',
    label: 'User directories',
    purpose: 'Personal home folders for standard users (e.g., /home/kali).',
    example: 'ls /home',
    color: 'text-[#22C55E]',
  },
  {
    path: '/root',
    label: "Root user's home",
    purpose: 'Dedicated home directory for the superuser (administrator).',
    example: 'sudo ls /root',
    color: 'text-[#8B5CF6]',
  },
  {
    path: '/etc',
    label: 'Configuration files',
    purpose: 'System-wide settings, network configs, users, and service files.',
    example: 'cat /etc/hostname',
    color: 'text-[#00E5FF]',
  },
  {
    path: '/bin',
    label: 'Essential commands',
    purpose: 'Core binary executables needed by all users (ls, cp, bash).',
    example: 'ls /bin',
    color: 'text-[#22C55E]',
  },
  {
    path: '/var',
    label: 'Variable data and logs',
    purpose: 'Files that change frequently: system logs (/var/log), caches, mail.',
    example: 'ls /var/log',
    color: 'text-[#8B5CF6]',
  },
  {
    path: '/tmp',
    label: 'Temporary files',
    purpose: 'Scratch space for apps and users; usually cleared on reboot.',
    example: 'ls /tmp',
    color: 'text-amber-400',
  },
  {
    path: '/usr',
    label: 'User applications and utilities',
    purpose: 'Installed software, libraries, documentation, and shared resources.',
    example: 'ls /usr/bin',
    color: 'text-[#00E5FF]',
  },
];

export function Slide08FileSystem() {
  const [selected, setSelected] = useState<DirNode>(directories[0]);

  return (
    <SlideLayout
      badge="07 · Architecture"
      title="Linux File System Structure"
      subtitle="Everything in Linux starts at / (root). Click any directory to inspect its role."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive Tree */}
        <div className="lg:col-span-7 glass-panel rounded-2xl p-5">
          <div className="text-xs font-mono-code uppercase tracking-widest text-slate-400 mb-3">
            Interactive Directory Tree
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {directories.map((dir, idx) => {
              const isSelected = selected.path === dir.path;
              return (
                <motion.button
                  key={dir.path}
                  type="button"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  onClick={() => setSelected(dir)}
                  className={`flex items-center justify-between p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#00E5FF]/12 border-[#00E5FF] shadow-[0_0_20px_rgba(0,229,255,0.16)]'
                      : 'bg-white/[0.03] border-white/10 hover:border-white/25 hover:bg-white/[0.06]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {isSelected ? (
                      <FolderOpen className={`w-5 h-5 shrink-0 ${dir.color}`} />
                    ) : (
                      <Folder className={`w-5 h-5 shrink-0 ${dir.color}`} />
                    )}
                    <div className="min-w-0">
                      <div className="font-mono-code text-base font-bold text-[#F8FAFC]">
                        {dir.path}
                      </div>
                      <div className="text-xs text-slate-400 truncate">
                        {dir.label}
                      </div>
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isSelected ? 'text-[#00E5FF] translate-x-0.5' : 'text-slate-500'
                    }`}
                  />
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Inspector Panel */}
        <motion.div
          key={selected.path}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="lg:col-span-5 glass-panel rounded-2xl p-6 border border-[#00E5FF]/30 space-y-5"
        >
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-[#00E5FF]/12 border border-[#00E5FF]/30">
              <FolderOpen className={`w-7 h-7 ${selected.color}`} />
            </div>
            <div>
              <div className="font-mono-code text-3xl font-bold text-[#F8FAFC]">
                {selected.path}
              </div>
              <div className="text-sm font-medium text-[#00E5FF]">
                {selected.label}
              </div>
            </div>
          </div>

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
            {selected.purpose}
          </p>

          <div className="rounded-xl bg-[#05070B] border border-white/10 p-4 font-mono-code text-sm">
            <div className="text-xs text-slate-400 mb-1.5">Try in terminal:</div>
            <div className="flex items-center gap-2">
              <span className="text-[#00E5FF]">kali@linux:~$</span>
              <span className="text-[#22C55E]">{selected.example}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
