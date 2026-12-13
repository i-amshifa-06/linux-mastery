import { motion } from 'framer-motion';
import { ArrowRight, FolderPlus, FilePlus, Copy, Move, Trash2, FolderMinus } from 'lucide-react';
import { SlideLayout } from '../components/SlideLayout';

const commands = [
  { cmd: 'mkdir projects', desc: 'Create a new directory', icon: FolderPlus, color: 'text-[#00E5FF]' },
  { cmd: 'touch notes.txt', desc: 'Create an empty file', icon: FilePlus, color: 'text-[#22C55E]' },
  { cmd: 'cp notes.txt backup.txt', desc: 'Copy a file or folder', icon: Copy, color: 'text-[#8B5CF6]' },
  { cmd: 'mv backup.txt projects/', desc: 'Move or rename a file', icon: Move, color: 'text-[#00E5FF]' },
  { cmd: 'rm notes.txt', desc: 'Delete a file permanently', icon: Trash2, color: 'text-rose-400' },
  { cmd: 'rmdir old_dir', desc: 'Remove an empty directory', icon: FolderMinus, color: 'text-amber-400' },
];

export function Slide10FileManagement() {
  return (
    <SlideLayout
      badge="09 · File Operations"
      title="File & Directory Management"
      subtitle="Create, copy, move, and remove files and folders cleanly from the terminal."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Command Grid */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {commands.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.cmd}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="glass-card rounded-xl p-4 space-y-2"
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-5 h-5 ${item.color}`} />
                  <span className="font-mono-code text-sm sm:text-base font-bold text-[#F8FAFC]">
                    {item.cmd.split(' ')[0]}
                  </span>
                </div>
                <div className="font-mono-code text-xs text-[#22C55E] bg-[#05070B] px-2.5 py-1.5 rounded-md border border-white/10 truncate">
                  $ {item.cmd}
                </div>
                <p className="text-xs sm:text-sm text-slate-300/90">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Before and After Structure */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="lg:col-span-6 glass-panel rounded-2xl p-6 space-y-4"
        >
          <div className="text-xs font-mono-code uppercase tracking-widest text-[#00E5FF]">
            Before &amp; After Directory Structure
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-11 gap-3 items-center font-mono-code text-xs sm:text-sm">
            {/* Before */}
            <div className="sm:col-span-5 rounded-xl bg-[#05070B] border border-white/10 p-4 space-y-1.5">
              <div className="text-slate-400 text-xs mb-2">BEFORE</div>
              <div className="text-[#00E5FF]">~/lab/</div>
              <div className="pl-3 text-slate-300">├── readme.md</div>
              <div className="pl-3 text-slate-500">└── old_dir/</div>
            </div>

            <div className="sm:col-span-1 flex justify-center">
              <ArrowRight className="w-5 h-5 text-[#22C55E] rotate-90 sm:rotate-0" />
            </div>

            {/* After */}
            <div className="sm:col-span-5 rounded-xl bg-[#05070B] border border-[#22C55E]/35 p-4 space-y-1.5">
              <div className="text-[#22C55E] text-xs mb-2">AFTER</div>
              <div className="text-[#00E5FF]">~/lab/</div>
              <div className="pl-3 text-slate-300">├── readme.md</div>
              <div className="pl-3 text-[#22C55E]">└── projects/</div>
              <div className="pl-7 text-[#8B5CF6]">└── backup.txt</div>
            </div>
          </div>

          <div className="text-xs sm:text-sm text-slate-300/90 bg-white/[0.03] border border-white/10 rounded-xl p-3.5">
            <span className="text-rose-400 font-semibold">Tip:</span> Use{' '}
            <code className="font-mono-code text-[#22C55E]">rm -r folder</code> carefully — terminal deletions bypass the Recycle Bin.
          </div>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
