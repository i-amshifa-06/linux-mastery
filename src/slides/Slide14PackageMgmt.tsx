import { motion } from 'framer-motion';
import { Package, RefreshCw, ArrowUpCircle, Download, Trash2 } from 'lucide-react';
import { SlideLayout } from '../components/SlideLayout';
import { InteractiveTerminal } from '../components/InteractiveTerminal';

const aptCommands = [
  {
    cmd: 'sudo apt update',
    desc: 'Refreshes the local list of available packages from repositories.',
    icon: RefreshCw,
    color: 'text-[#00E5FF]',
  },
  {
    cmd: 'sudo apt upgrade',
    desc: 'Installs newer versions of all currently installed packages.',
    icon: ArrowUpCircle,
    color: 'text-[#8B5CF6]',
  },
  {
    cmd: 'sudo apt install nano',
    desc: 'Downloads and installs a new package (and its dependencies).',
    icon: Download,
    color: 'text-[#22C55E]',
  },
  {
    cmd: 'sudo apt remove nano',
    desc: 'Uninstalls a package from your system cleanly.',
    icon: Trash2,
    color: 'text-rose-400',
  },
];

const aptSteps = [
  {
    command: 'sudo apt update',
    output: [
      'Hit:1 http://http.kali.org/kali kali-rolling InRelease',
      'Reading package lists... Done',
      '12 packages can be upgraded.',
    ],
  },
  {
    command: 'sudo apt install nano',
    output: [
      'Setting up nano (7.2-2) ...',
      'Processing triggers for man-db ...',
    ],
  },
];

export function Slide14PackageMgmt() {
  return (
    <SlideLayout
      badge="13 · Software Management"
      title="Package Management with APT"
      subtitle="No sketchy installers — Linux installs verified software directly from trusted repositories."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-6 space-y-3.5">
          <div className="glass-panel rounded-xl p-4 flex items-center gap-3 border border-[#00E5FF]/25">
            <Package className="w-6 h-6 text-[#00E5FF] shrink-0" />
            <p className="text-sm sm:text-base text-slate-200">
              <strong className="text-[#F8FAFC]">APT (Advanced Package Tool)</strong> fetches signed software from official Debian/Kali repositories.
            </p>
          </div>

          {aptCommands.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.cmd}
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.07 }}
                className="glass-card rounded-xl p-4 flex items-start gap-3.5"
              >
                <Icon className={`w-5 h-5 mt-1 shrink-0 ${item.color}`} />
                <div>
                  <code className="font-mono-code text-sm sm:text-base font-bold text-[#22C55E]">
                    {item.cmd}
                  </code>
                  <p className="text-xs sm:text-sm text-slate-300/90 mt-1">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="lg:col-span-6"
        >
          <InteractiveTerminal
            title="kali@linux: ~ (apt)"
            steps={aptSteps}
            typingSpeedMs={30}
            className="min-h-[320px]"
          />
        </motion.div>
      </div>
    </SlideLayout>
  );
}
