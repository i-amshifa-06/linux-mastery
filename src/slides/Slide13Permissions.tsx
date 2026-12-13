import { motion } from 'framer-motion';
import { Shield, KeyRound, Lock, UserCheck } from 'lucide-react';
import { SlideLayout } from '../components/SlideLayout';

const permCommands = [
  { cmd: 'id', desc: 'Shows your user ID (UID), group ID (GID), and groups.', icon: UserCheck },
  { cmd: 'sudo', desc: 'Runs a single command with superuser (root) privileges.', icon: Shield },
  { cmd: 'chmod', desc: 'Changes file or directory access permissions.', icon: Lock },
  { cmd: 'chown', desc: 'Changes the owner and group of a file or directory.', icon: KeyRound },
];

const rwx = [
  { letter: 'r', name: 'Read', value: '4', desc: 'View file or list directory', color: 'text-[#00E5FF] border-[#00E5FF]/40 bg-[#00E5FF]/10' },
  { letter: 'w', name: 'Write', value: '2', desc: 'Modify or delete contents', color: 'text-[#8B5CF6] border-[#8B5CF6]/40 bg-[#8B5CF6]/10' },
  { letter: 'x', name: 'Execute', value: '1', desc: 'Run as a program or enter dir', color: 'text-[#22C55E] border-[#22C55E]/40 bg-[#22C55E]/10' },
];

export function Slide13Permissions() {
  return (
    <SlideLayout
      badge="12 · Security Model"
      title="Users & Permissions"
      subtitle="Linux protects every file with strict ownership and rwx access rules."
      accentColor="purple"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Commands + rwx values */}
        <div className="lg:col-span-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {permCommands.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.cmd}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.06 }}
                  className="glass-card rounded-xl p-4"
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <Icon className="w-4 h-4 text-[#8B5CF6]" />
                    <code className="font-mono-code text-lg font-bold text-[#00E5FF]">
                      {item.cmd}
                    </code>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300/90 leading-snug">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <div className="grid grid-cols-3 gap-3">
            {rwx.map((perm) => (
              <div
                key={perm.letter}
                className={`rounded-xl p-3.5 border text-center ${perm.color}`}
              >
                <div className="font-mono-code text-2xl font-bold">
                  {perm.letter} = {perm.value}
                </div>
                <div className="font-display font-semibold text-sm text-[#F8FAFC] mt-0.5">
                  {perm.name}
                </div>
                <div className="text-[11px] text-slate-300/80 mt-1">
                  {perm.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* chmod 755 visual breakdown */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="lg:col-span-6 glass-panel rounded-2xl p-6 border border-[#22C55E]/30 space-y-5"
        >
          <div>
            <div className="text-xs font-mono-code uppercase tracking-widest text-[#22C55E] mb-2">
              Permission Example
            </div>
            <div className="bg-[#05070B] border border-white/10 rounded-xl px-4 py-3 font-mono-code text-lg sm:text-xl text-[#22C55E]">
              $ chmod <span className="text-[#00E5FF] font-bold">7</span>
              <span className="text-[#8B5CF6] font-bold">5</span>
              <span className="text-amber-400 font-bold">5</span> script.sh
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-[#00E5FF]/10 border border-[#00E5FF]/35 p-4">
              <div className="font-mono-code text-3xl font-bold text-[#00E5FF]">7</div>
              <div className="font-display font-semibold text-sm text-[#F8FAFC] mt-1">
                Owner
              </div>
              <div className="font-mono-code text-xs text-slate-300 mt-1">
                rwx (4+2+1)
              </div>
              <div className="text-[11px] text-slate-400 mt-1">Full control</div>
            </div>

            <div className="rounded-xl bg-[#8B5CF6]/10 border border-[#8B5CF6]/35 p-4">
              <div className="font-mono-code text-3xl font-bold text-[#8B5CF6]">5</div>
              <div className="font-display font-semibold text-sm text-[#F8FAFC] mt-1">
                Group
              </div>
              <div className="font-mono-code text-xs text-slate-300 mt-1">
                r-x (4+0+1)
              </div>
              <div className="text-[11px] text-slate-400 mt-1">Read &amp; Run</div>
            </div>

            <div className="rounded-xl bg-amber-400/10 border border-amber-400/35 p-4">
              <div className="font-mono-code text-3xl font-bold text-amber-400">5</div>
              <div className="font-display font-semibold text-sm text-[#F8FAFC] mt-1">
                Others
              </div>
              <div className="font-mono-code text-xs text-slate-300 mt-1">
                r-x (4+0+1)
              </div>
              <div className="text-[11px] text-slate-400 mt-1">Read &amp; Run</div>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-300/90 text-center">
            Result: <code className="font-mono-code text-[#22C55E]">-rwxr-xr-x</code> — Owner can edit &amp; run; everyone else can read &amp; run.
          </p>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
