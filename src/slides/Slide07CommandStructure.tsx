import { motion } from 'framer-motion';
import { SlideLayout } from '../components/SlideLayout';
import { InteractiveTerminal } from '../components/InteractiveTerminal';

const cmdSteps = [
  {
    command: 'ls -la',
    output: [
      'total 32',
      'drwxr-xr-x  5 kali kali 4096 Dec 12 10:00 .',
      'drwxr-xr-x  3 root root 4096 Dec 10 09:15 ..',
      '-rw-------  1 kali kali  220 Dec 10 09:15 .bash_history',
      '-rw-r--r--  1 kali kali 3771 Dec 10 09:15 .bashrc',
      'drwxr-xr-x  2 kali kali 4096 Dec 12 09:40 Documents',
      '-rwxr-xr-x  1 kali kali  128 Dec 12 09:55 scan.sh',
    ],
  },
];

const breakdown = [
  {
    token: 'ls',
    role: 'Command',
    desc: 'Lists directory contents.',
    style: 'text-[#00E5FF] border-[#00E5FF]/40 bg-[#00E5FF]/10',
  },
  {
    token: '-l',
    role: 'Option (Long)',
    desc: 'Displays permissions, owner, size, and date.',
    style: 'text-[#8B5CF6] border-[#8B5CF6]/40 bg-[#8B5CF6]/10',
  },
  {
    token: '-a',
    role: 'Option (All)',
    desc: 'Shows hidden files starting with a dot (e.g. .bashrc).',
    style: 'text-[#22C55E] border-[#22C55E]/40 bg-[#22C55E]/10',
  },
];

export function Slide07CommandStructure() {
  return (
    <SlideLayout
      badge="06 · Syntax"
      title="Basic Linux Command Structure"
      subtitle="Almost every Linux command follows one predictable pattern."
      accentColor="green"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-6 space-y-5">
          {/* Syntax Banner */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="glass-panel rounded-2xl p-6 text-center border border-[#00E5FF]/30"
          >
            <div className="text-xs font-mono-code uppercase tracking-widest text-slate-400 mb-3">
              Universal Command Format
            </div>
            <div className="font-mono-code text-xl sm:text-2xl lg:text-3xl font-bold flex flex-wrap items-center justify-center gap-3">
              <span className="text-[#00E5FF]">command</span>
              <span className="text-[#8B5CF6]">[options]</span>
              <span className="text-[#22C55E]">[arguments]</span>
            </div>
          </motion.div>

          {/* Breakdown Cards */}
          <div className="space-y-3">
            {breakdown.map((item, idx) => (
              <motion.div
                key={item.token}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: 0.15 + idx * 0.08 }}
                className="glass-card rounded-xl p-4 flex items-center gap-4"
              >
                <div
                  className={`font-mono-code text-xl font-bold px-4 py-2 rounded-lg border shrink-0 min-w-[72px] text-center ${item.style}`}
                >
                  {item.token}
                </div>
                <div>
                  <div className="font-display font-semibold text-base text-[#F8FAFC]">
                    {item.role}
                  </div>
                  <div className="text-sm text-slate-300/90">{item.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-6"
        >
          <InteractiveTerminal
            title="kali@linux: ~/example"
            steps={cmdSteps}
            className="min-h-[320px]"
          />
        </motion.div>
      </div>
    </SlideLayout>
  );
}
