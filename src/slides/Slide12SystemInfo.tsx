import { motion } from 'framer-motion';
import { SlideLayout } from '../components/SlideLayout';
import { InteractiveTerminal } from '../components/InteractiveTerminal';

const sysCommands = [
  { cmd: 'whoami', reveals: 'Current logged-in username' },
  { cmd: 'uname -a', reveals: 'Kernel version, hostname, and CPU architecture' },
  { cmd: 'date', reveals: 'Current system date and time' },
  { cmd: 'uptime', reveals: 'How long the system has been running & load average' },
  { cmd: 'free -h', reveals: 'RAM and swap memory usage (human-readable)' },
  { cmd: 'df -h', reveals: 'Disk space usage across mounted filesystems' },
  { cmd: 'top', reveals: 'Live real-time view of CPU, memory, and running processes' },
];

const sysTerminalSteps = [
  {
    command: 'whoami && uname -sr',
    output: ['kali', 'Linux 6.8.11-kali-amd64'],
  },
  {
    command: 'free -h',
    output: [
      '               total        used        free',
      'Mem:           7.8Gi       2.1Gi       4.4Gi',
    ],
  },
  {
    command: 'df -h /',
    output: [
      'Filesystem      Size  Used Avail Use% Mounted on',
      '/dev/sda1        50G   18G   30G  38% /',
    ],
  },
];

export function Slide12SystemInfo() {
  return (
    <SlideLayout
      badge="11 · Diagnostics"
      title="System Information Commands"
      subtitle="Quickly check who you are, what hardware you're on, and system health."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-6 space-y-2.5">
          {sysCommands.map((item, idx) => (
            <motion.div
              key={item.cmd}
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="glass-card rounded-xl px-4 py-3 flex items-center justify-between gap-4"
            >
              <code className="font-mono-code text-sm sm:text-base font-bold text-[#00E5FF] bg-[#05070B] px-3 py-1 rounded-lg border border-white/10 shrink-0">
                {item.cmd}
              </code>
              <span className="text-sm sm:text-base text-slate-200 text-right">
                {item.reveals}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="lg:col-span-6"
        >
          <InteractiveTerminal
            title="kali@linux: ~/system-check"
            steps={sysTerminalSteps}
            typingSpeedMs={28}
            className="min-h-[340px]"
          />
        </motion.div>
      </div>
    </SlideLayout>
  );
}
