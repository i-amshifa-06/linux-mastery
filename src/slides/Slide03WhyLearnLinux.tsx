import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Bug,
  Cloud,
  Server,
  Network,
  Infinity as InfinityIcon,
  Code,
} from 'lucide-react';
import { SlideLayout } from '../components/SlideLayout';

const domains = [
  {
    icon: ShieldCheck,
    title: 'Cybersecurity',
    desc: 'Defend systems, analyze logs, and harden servers.',
    accent: 'text-[#00E5FF] border-[#00E5FF]/30 bg-[#00E5FF]/10',
  },
  {
    icon: Bug,
    title: 'Ethical Hacking',
    desc: 'Run penetration tests and security assessments.',
    accent: 'text-[#8B5CF6] border-[#8B5CF6]/30 bg-[#8B5CF6]/10',
  },
  {
    icon: Cloud,
    title: 'Cloud Computing',
    desc: 'AWS, Azure, and GCP workloads run predominantly on Linux.',
    accent: 'text-[#22C55E] border-[#22C55E]/30 bg-[#22C55E]/10',
  },
  {
    icon: Server,
    title: 'Server Administration',
    desc: 'Manage web servers, databases, and enterprise uptime.',
    accent: 'text-[#00E5FF] border-[#00E5FF]/30 bg-[#00E5FF]/10',
  },
  {
    icon: Network,
    title: 'Networking',
    desc: 'Inspect packets, configure firewalls, and route traffic.',
    accent: 'text-[#8B5CF6] border-[#8B5CF6]/30 bg-[#8B5CF6]/10',
  },
  {
    icon: InfinityIcon,
    title: 'DevOps',
    desc: 'Automate CI/CD pipelines, Docker containers, and Kubernetes.',
    accent: 'text-[#22C55E] border-[#22C55E]/30 bg-[#22C55E]/10',
  },
  {
    icon: Code,
    title: 'Software Development',
    desc: 'Build, compile, and deploy faster with native CLI tooling.',
    accent: 'text-[#00E5FF] border-[#00E5FF]/30 bg-[#00E5FF]/10',
  },
];

export function Slide03WhyLearnLinux() {
  return (
    <SlideLayout
      badge="02 · Career Impact"
      title="Why Learn Linux?"
      subtitle="One foundational skill that unlocks seven high-demand technology domains."
      accentColor="purple"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {domains.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.38, delay: idx * 0.06 }}
              whileHover={{ y: -4 }}
              className={`glass-card rounded-2xl p-5 flex flex-col justify-between ${
                idx === domains.length - 1 ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div>
                <div
                  className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-4 ${item.accent}`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-slate-300/90 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </SlideLayout>
  );
}
