import { motion } from 'framer-motion';
import { Rocket, FolderTree } from 'lucide-react';
import { SlideLayout } from '../components/SlideLayout';
import { InteractiveTerminal } from '../components/InteractiveTerminal';

const challengeSteps = [
  {
    command: 'mkdir Linux_Practice && cd Linux_Practice',
    output: [],
  },
  {
    command: 'mkdir Documents Images Scripts',
    prompt: 'kali@linux:~/Linux_Practice$',
    output: [],
  },
  {
    command: 'touch Documents/notes.txt Scripts/hello.sh',
    prompt: 'kali@linux:~/Linux_Practice$',
    output: [],
  },
  {
    command: 'echo "Welcome to Linux Training" > Documents/notes.txt',
    prompt: 'kali@linux:~/Linux_Practice$',
    output: [],
  },
  {
    command: 'cat Documents/notes.txt',
    prompt: 'kali@linux:~/Linux_Practice$',
    output: ['Welcome to Linux Training'],
  },
  {
    command: 'ls -R',
    prompt: 'kali@linux:~/Linux_Practice$',
    output: [
      '.:',
      'Documents  Images  Scripts',
      './Documents: notes.txt',
      './Images:',
      './Scripts: hello.sh',
    ],
  },
];

const commandList = [
  'mkdir Linux_Practice',
  'cd Linux_Practice',
  'mkdir Documents Images Scripts',
  'touch Documents/notes.txt',
  'touch Scripts/hello.sh',
  'echo "Welcome to Linux Training" > Documents/notes.txt',
  'cat Documents/notes.txt',
  'ls -R',
];

export function Slide15Challenge() {
  return (
    <SlideLayout
      badge="14 · Hands-On Lab"
      title="BUILD YOUR FIRST LINUX PROJECT"
      subtitle="Combine navigation, folder creation, file writing, and recursive listing in one workflow."
      accentColor="green"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Instructions + Expected Tree */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="glass-panel rounded-2xl p-4 sm:p-5 border border-[#22C55E]/30"
          >
            <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-widest text-[#22C55E] mb-3">
              <Rocket className="w-4 h-4" />
              <span>Run These Commands</span>
            </div>
            <div className="bg-[#05070B] rounded-xl p-3.5 border border-white/10 font-mono-code text-xs sm:text-sm space-y-1.5 text-[#22C55E] overflow-x-auto">
              {commandList.map((line, i) => (
                <div key={i} className="whitespace-nowrap">
                  <span className="text-slate-500 mr-2 select-none">$</span>
                  {line}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.15 }}
            className="glass-panel rounded-2xl p-4 sm:p-5 border border-[#00E5FF]/25 flex-1"
          >
            <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-widest text-[#00E5FF] mb-2.5">
              <FolderTree className="w-4 h-4" />
              <span>Expected Directory Tree</span>
            </div>
            <pre className="font-mono-code text-xs sm:text-sm text-slate-200 leading-6">
{`Linux_Practice/
├── Documents/
│   └── notes.txt
├── Images/
└── Scripts/
    └── hello.sh`}
            </pre>
          </motion.div>
        </div>

        {/* Right: Live Terminal Simulation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="lg:col-span-7 flex"
        >
          <InteractiveTerminal
            title="kali@linux: ~/challenge"
            steps={challengeSteps}
            typingSpeedMs={22}
            compact
            className="w-full min-h-[360px]"
          />
        </motion.div>
      </div>
    </SlideLayout>
  );
}
