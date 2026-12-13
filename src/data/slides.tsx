import type { SlideDefinition } from '../types/slide';
import { Slide01Intro } from '../slides/Slide01Intro';
import { Slide02WhatIsLinux } from '../slides/Slide02WhatIsLinux';
import { Slide03WhyLearnLinux } from '../slides/Slide03WhyLearnLinux';
import { Slide04Distros } from '../slides/Slide04Distros';
import { Slide05KaliIntro } from '../slides/Slide05KaliIntro';
import { Slide06TerminalShell } from '../slides/Slide06TerminalShell';
import { Slide07CommandStructure } from '../slides/Slide07CommandStructure';
import { Slide08FileSystem } from '../slides/Slide08FileSystem';
import { Slide09Navigation } from '../slides/Slide09Navigation';
import { Slide10FileManagement } from '../slides/Slide10FileManagement';
import { Slide11ReadingEditing } from '../slides/Slide11ReadingEditing';
import { Slide12SystemInfo } from '../slides/Slide12SystemInfo';
import { Slide13Permissions } from '../slides/Slide13Permissions';
import { Slide14PackageMgmt } from '../slides/Slide14PackageMgmt';
import { Slide15Challenge } from '../slides/Slide15Challenge';
import { Slide16WhatsNext } from '../slides/Slide16WhatsNext';

export const slides: SlideDefinition[] = [
  {
    id: 1,
    title: 'Linux Fundamentals',
    shortTitle: 'Introduction',
    section: 'Welcome',
    durationMinutes: 4,
    presenterNotes: [
      'Welcome everyone to Google Meet and verify audio/screen share clarity.',
      'Explain that this 90-minute workshop is hands-on and beginner-friendly.',
      'Press F for Fullscreen and use Space or Arrow keys to navigate.',
    ],
    render: () => <Slide01Intro />,
  },
  {
    id: 2,
    title: 'What Is Linux?',
    shortTitle: 'What Is Linux?',
    section: 'Foundations',
    durationMinutes: 5,
    presenterNotes: [
      'Clarify that Linux is technically the kernel, paired with GNU/open-source tools.',
      'Walk through the 4-layer diagram: User -> Applications -> Linux OS -> Hardware.',
      'Mention Android, cloud servers, and supercomputers all run on Linux.',
    ],
    render: () => <Slide02WhatIsLinux />,
  },
  {
    id: 3,
    title: 'Why Learn Linux?',
    shortTitle: 'Why Learn Linux?',
    section: 'Career Impact',
    durationMinutes: 5,
    presenterNotes: [
      'Connect Linux to real-world roles: Cybersecurity, Cloud, DevOps, Networking.',
      'Ask participants in chat which field they are most excited about.',
    ],
    render: () => <Slide03WhyLearnLinux />,
  },
  {
    id: 4,
    title: 'Linux Distributions',
    shortTitle: 'Linux Distributions',
    section: 'Ecosystem',
    durationMinutes: 5,
    presenterNotes: [
      'Explain why there are many distros: same kernel, different pre-installed tools and goals.',
      'Highlight Kali Linux as our practical cybersecurity environment today.',
    ],
    render: () => <Slide04Distros />,
  },
  {
    id: 5,
    title: 'Introduction to Kali Linux',
    shortTitle: 'Intro to Kali Linux',
    section: 'Practical Lab',
    durationMinutes: 5,
    presenterNotes: [
      'Emphasize Kali is Debian-based — everything learned here also works on Ubuntu/Debian.',
      'Mention ethical responsibility and authorized testing only.',
    ],
    render: () => <Slide05KaliIntro />,
  },
  {
    id: 6,
    title: 'Understanding the Linux Terminal',
    shortTitle: 'Terminal & Shell',
    section: 'Core Concepts',
    durationMinutes: 6,
    presenterNotes: [
      'Distinguish Terminal (the window) vs Shell (Bash/Zsh interpreter) vs Command.',
      'Walk through User -> Terminal -> Shell -> Kernel -> Hardware.',
    ],
    render: () => <Slide06TerminalShell />,
  },
  {
    id: 7,
    title: 'Basic Linux Command Structure',
    shortTitle: 'Command Structure',
    section: 'Syntax',
    durationMinutes: 5,
    presenterNotes: [
      'Break down command [options] [arguments].',
      'Explain combining flags: ls -l -a becomes ls -la.',
    ],
    render: () => <Slide07CommandStructure />,
  },
  {
    id: 8,
    title: 'File System Structure',
    shortTitle: 'File System Tree',
    section: 'Architecture',
    durationMinutes: 7,
    presenterNotes: [
      'Contrast / (root) with Windows C:\\ drive letters.',
      'Click through /home, /root, /etc, /bin, /var, /tmp, and /usr interactively.',
    ],
    render: () => <Slide08FileSystem />,
  },
  {
    id: 9,
    title: 'Basic Navigation Commands',
    shortTitle: 'Navigation Commands',
    section: 'Navigation',
    durationMinutes: 8,
    presenterNotes: [
      'Click each command card (pwd, ls, ls -la, cd, cd .., cd ~, clear) to demo live.',
      'Remind learners that Linux paths are case-sensitive!',
    ],
    render: () => <Slide09Navigation />,
  },
  {
    id: 10,
    title: 'File and Directory Management',
    shortTitle: 'File Management',
    section: 'File Operations',
    durationMinutes: 8,
    presenterNotes: [
      'Demo mkdir, touch, cp, mv, rm, and rmdir.',
      'Point out the before-and-after directory tree and warn about rm having no Recycle Bin.',
    ],
    render: () => <Slide10FileManagement />,
  },
  {
    id: 11,
    title: 'Reading and Editing Files',
    shortTitle: 'Reading & Editing',
    section: 'File Inspection',
    durationMinutes: 7,
    presenterNotes: [
      'Click through cat, nano, head, tail, less, wc.',
      'Mention Ctrl+O to save and Ctrl+X to exit in nano.',
    ],
    render: () => <Slide11ReadingEditing />,
  },
  {
    id: 12,
    title: 'System Information Commands',
    shortTitle: 'System Information',
    section: 'Diagnostics',
    durationMinutes: 6,
    presenterNotes: [
      'Explain -h (human-readable) on free -h and df -h.',
      'Mention pressing q to quit top.',
    ],
    render: () => <Slide12SystemInfo />,
  },
  {
    id: 13,
    title: 'Users and Permissions',
    shortTitle: 'Users & Permissions',
    section: 'Security Model',
    durationMinutes: 7,
    presenterNotes: [
      'Explain r=4, w=2, x=1 and why 755 means Owner=rwx, Group=r-x, Others=r-x.',
      'Highlight least-privilege principle and responsible use of sudo.',
    ],
    render: () => <Slide13Permissions />,
  },
  {
    id: 14,
    title: 'Package Management',
    shortTitle: 'Package Management',
    section: 'APT',
    durationMinutes: 5,
    presenterNotes: [
      'Explain why we run sudo apt update before installing packages.',
      'Contrast official repositories with downloading random .exe installers.',
    ],
    render: () => <Slide14PackageMgmt />,
  },
  {
    id: 15,
    title: 'Build Your First Linux Project',
    shortTitle: 'Practical Challenge',
    section: 'Hands-On Lab',
    durationMinutes: 8,
    presenterNotes: [
      'Give participants 5 minutes to type and run the challenge in their own terminal.',
      'Verify their output matches the expected Linux_Practice tree with ls -R.',
    ],
    render: () => <Slide15Challenge />,
  },
  {
    id: 16,
    title: 'You Have Entered The Linux World',
    shortTitle: "What's Next?",
    section: 'Wrap-Up',
    durationMinutes: 4,
    presenterNotes: [
      'Review the 6-step roadmap from Linux Fundamentals to Ethical Hacking.',
      'End with the closing quote, thank participants, and open for Q&A.',
    ],
    render: () => <Slide16WhatsNext />,
  },
];
