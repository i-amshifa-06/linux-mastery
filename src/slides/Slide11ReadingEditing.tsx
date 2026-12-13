import { useState } from 'react';
import { motion } from 'framer-motion';
import { SlideLayout } from '../components/SlideLayout';
import { InteractiveTerminal, type TerminalStep } from '../components/InteractiveTerminal';

interface ReadTool {
  cmd: string;
  role: string;
  desc: string;
  steps: TerminalStep[];
}

const tools: ReadTool[] = [
  {
    cmd: 'cat',
    role: 'Print full file',
    desc: 'Outputs the entire contents of small files directly to the terminal.',
    steps: [
      {
        command: 'cat server.log',
        output: [
          '[INFO] Auth service started on :443',
          '[WARN] Failed login from 192.168.1.44',
          '[INFO] Health check OK',
        ],
      },
    ],
  },
  {
    cmd: 'nano',
    role: 'Terminal text editor',
    desc: 'Beginner-friendly interactive editor right inside the terminal (Ctrl+O save, Ctrl+X exit).',
    steps: [
      {
        command: 'nano notes.txt',
        output: [
          '  GNU nano 7.2             notes.txt',
          'Welcome to Linux Fundamentals!',
          '^O Write Out   ^X Exit   ^W Where Is',
        ],
      },
    ],
  },
  {
    cmd: 'head',
    role: 'First 10 lines',
    desc: 'Quickly preview the top of a large file or log without loading everything.',
    steps: [
      {
        command: 'head -n 3 /etc/passwd',
        output: [
          'root:x:0:0:root:/root:/bin/bash',
          'daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin',
          'bin:x:2:2:bin:/bin:/usr/sbin/nologin',
        ],
      },
    ],
  },
  {
    cmd: 'tail',
    role: 'Last 10 lines',
    desc: 'Inspect the newest entries at the bottom of log files (add -f to watch live).',
    steps: [
      {
        command: 'tail -n 2 /var/log/auth.log',
        output: [
          'Dec 12 18:10:01 kali sudo: pam_unix(sudo:session): session opened',
          'Dec 12 18:10:04 kali sshd[1042]: Accepted publickey for kali',
        ],
      },
    ],
  },
  {
    cmd: 'less',
    role: 'Scrollable pager',
    desc: 'Read huge files page-by-page using arrow keys; press q to quit.',
    steps: [
      {
        command: 'less /var/log/syslog',
        output: [
          'Dec 12 18:01:12 kali systemd[1]: Started Network Manager.',
          ': (scroll with ↑ ↓, press q to quit)',
        ],
      },
    ],
  },
  {
    cmd: 'wc',
    role: 'Word & line count',
    desc: 'Counts lines, words, and bytes — great for analyzing logs or wordlists.',
    steps: [
      {
        command: 'wc -l server.log',
        output: ['3 server.log'],
      },
    ],
  },
];

export function Slide11ReadingEditing() {
  const [selected, setSelected] = useState<ReadTool>(tools[0]);

  return (
    <SlideLayout
      badge="10 · File Inspection"
      title="Reading & Editing Files"
      subtitle="Inspect logs, edit configs, and count lines without leaving the keyboard."
      accentColor="purple"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
          {tools.map((tool, idx) => {
            const isSelected = selected.cmd === tool.cmd;
            return (
              <motion.button
                key={tool.cmd}
                type="button"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                onClick={() => setSelected(tool)}
                className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#8B5CF6]/18 border-[#8B5CF6] shadow-[0_0_22px_rgba(139,92,246,0.22)]'
                    : 'glass-card'
                }`}
              >
                <div className="font-mono-code text-xl font-bold text-[#00E5FF] mb-1">
                  {tool.cmd}
                </div>
                <div className="text-xs sm:text-sm font-medium text-[#F8FAFC]">
                  {tool.role}
                </div>
              </motion.button>
            );
          })}
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="glass-panel rounded-2xl p-5 border border-[#8B5CF6]/30">
            <div className="flex items-center justify-between mb-1">
              <span className="font-mono-code text-2xl font-bold text-[#F8FAFC]">
                {selected.cmd}
              </span>
              <span className="text-xs font-mono-code px-2.5 py-1 rounded-full bg-[#8B5CF6]/20 text-[#8B5CF6]">
                {selected.role}
              </span>
            </div>
            <p className="text-sm sm:text-base text-slate-300 mt-1">
              {selected.desc}
            </p>
          </div>

          <InteractiveTerminal
            title={`kali@linux: ~ (${selected.cmd})`}
            steps={selected.steps}
            typingSpeedMs={28}
            className="min-h-[210px]"
          />
        </div>
      </div>
    </SlideLayout>
  );
}
