import { motion } from 'framer-motion';

export function CyberBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden bg-[#080B12] z-0">
      {/* Subtle perspective grid */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(0, 229, 255, 0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 229, 255, 0.35) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Ambient radial glows */}
      <motion.div
        animate={{
          opacity: [0.16, 0.24, 0.16],
          scale: [1, 1.08, 1],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-40 -left-40 h-[540px] w-[540px] rounded-full bg-[#00E5FF]/15 blur-[140px]"
      />

      <motion.div
        animate={{
          opacity: [0.14, 0.22, 0.14],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute -bottom-48 -right-40 h-[580px] w-[580px] rounded-full bg-[#8B5CF6]/18 blur-[150px]"
      />

      {/* Subtle scanline vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at center, transparent 45%, rgba(8, 11, 18, 0.85) 100%)',
        }}
      />
    </div>
  );
}
