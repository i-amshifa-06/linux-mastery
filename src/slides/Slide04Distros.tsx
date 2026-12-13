import { motion } from 'framer-motion';
import { Shield, Layers, Star } from 'lucide-react';
import { SlideLayout } from '../components/SlideLayout';

const distros = [
  {
    name: 'Kali Linux',
    tag: 'Our Workshop Lab',
    purpose: 'Cybersecurity, penetration testing, and digital forensics.',
    base: 'Debian-based',
    highlighted: true,
  },
  {
    name: 'Ubuntu',
    tag: 'Beginner & Cloud',
    purpose: 'Popular desktop OS and #1 choice for cloud servers.',
    base: 'Debian-based',
    highlighted: false,
  },
  {
    name: 'Debian',
    tag: 'Rock-Solid Stability',
    purpose: 'Ultra-reliable foundation for servers and other distros.',
    base: 'Independent',
    highlighted: false,
  },
  {
    name: 'Fedora',
    tag: 'Modern & Cutting-Edge',
    purpose: 'Latest open-source tech, favored by developers.',
    base: 'Red Hat family',
    highlighted: false,
  },
  {
    name: 'Arch Linux',
    tag: 'Minimal & DIY',
    purpose: 'Build your exact system from scratch; rolling release.',
    base: 'Independent',
    highlighted: false,
  },
  {
    name: 'Linux Mint',
    tag: 'Desktop Friendly',
    purpose: 'Smooth transition for Windows users entering Linux.',
    base: 'Ubuntu/Debian',
    highlighted: false,
  },
];

export function Slide04Distros() {
  return (
    <SlideLayout
      badge="03 · Ecosystem"
      title="Linux Distributions"
      subtitle="Same Linux kernel underneath — tailored packages, tools, and desktops for different goals."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {distros.map((d, idx) => (
          <motion.div
            key={d.name}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: idx * 0.06 }}
            className={`rounded-2xl p-5 flex flex-col justify-between transition-all ${
              d.highlighted
                ? 'bg-gradient-to-br from-[#00E5FF]/15 via-[#0D1424] to-[#8B5CF6]/15 border-2 border-[#00E5FF] glow-cyan'
                : 'glass-card'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-mono-code px-2.5 py-1 rounded-full ${
                    d.highlighted
                      ? 'bg-[#00E5FF] text-[#080B12] font-bold'
                      : 'bg-white/8 text-slate-300'
                  }`}
                >
                  {d.highlighted ? (
                    <Star className="w-3.5 h-3.5 fill-current" />
                  ) : (
                    <Layers className="w-3.5 h-3.5" />
                  )}
                  {d.tag}
                </span>
                <span className="text-xs font-mono-code text-slate-400">
                  {d.base}
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold text-[#F8FAFC] flex items-center gap-2">
                {d.highlighted && <Shield className="w-5 h-5 text-[#00E5FF]" />}
                {d.name}
              </h3>

              <p className="mt-2 text-sm sm:text-base text-slate-300/90 leading-relaxed">
                {d.purpose}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </SlideLayout>
  );
}
