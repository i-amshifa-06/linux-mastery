import { motion } from 'framer-motion';
import { ShieldAlert, Terminal, Wrench, Layers, Cpu } from 'lucide-react';
import { SlideLayout } from '../components/SlideLayout';
import { InteractiveTerminal } from '../components/InteractiveTerminal';

const kaliPoints = [
  {
    icon: ShieldAlert,
    title: 'What Is Kali Linux?',
    text: 'An open-source security-focused OS maintained by Offensive Security.',
  },
  {
    icon: Layers,
    title: 'Debian-Based Foundation',
    text: 'Built on Debian Testing — uses APT package management and standard Linux tools.',
  },
  {
    icon: Wrench,
    title: '600+ Security Utilities',
    text: 'Pre-equipped with Nmap, Wireshark, Metasploit, Burp Suite, and John the Ripper.',
  },
  {
    icon: Terminal,
    title: 'Terminal-First Workflows',
    text: 'Designed for fast command-line execution, scripting, and repeatable audits.',
  },
];

const kaliSteps = [
  {
    command: 'cat /etc/os-release | head -n 2',
    output: [
      'PRETTY_NAME="Kali GNU/Linux Rolling"',
      'NAME="Kali GNU/Linux"',
    ],
  },
  {
    command: 'which nmap wireshark metasploit-framework',
    output: [
      '/usr/bin/nmap',
      '/usr/bin/wireshark',
    ],
  },
];

export function Slide05KaliIntro() {
  return (
    <SlideLayout
      badge="04 · Practical Environment"
      title="Introduction to Kali Linux"
      subtitle="Why cybersecurity professionals rely on Kali Linux every day."
      accentColor="purple"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {kaliPoints.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="glass-card rounded-xl p-5"
              >
                <div className="flex items-center gap-3 mb-2.5">
                  <div className="p-2.5 rounded-lg bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 text-[#8B5CF6]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed">
                  {item.text}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Kali Visual + Terminal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="lg:col-span-5 space-y-4"
        >
          <div className="glass-panel rounded-2xl p-5 border border-[#00E5FF]/30 bg-gradient-to-br from-[#00E5FF]/10 via-[#0D121E] to-[#8B5CF6]/15 flex items-center gap-4">
            <div className="h-14 w-14 rounded-xl bg-[#00E5FF]/15 border border-[#00E5FF]/40 flex items-center justify-center shrink-0 glow-cyan">
              <Cpu className="w-8 h-8 text-[#00E5FF]" />
            </div>
            <div>
              <div className="font-mono-code text-xs uppercase tracking-widest text-[#00E5FF]">
                Kali Rolling · Security Lab
              </div>
              <div className="font-display text-xl font-bold text-[#F8FAFC]">
                Built for Penetration Testing &amp; Defense
              </div>
            </div>
          </div>

          <InteractiveTerminal
            title="kali@security-lab: ~"
            steps={kaliSteps}
            compact
          />
        </motion.div>
      </div>
    </SlideLayout>
  );
}
