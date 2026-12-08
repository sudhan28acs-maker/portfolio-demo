export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Web Apps' | 'Design Systems' | 'AI & 3D';
  year: string;
  description: string;
  highlights: string[];
  tags: string[];
  accent: string;
  liveUrl: string;
  repoUrl: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  summary: string;
  achievements: string[];
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  year: string;
  metric: string;
  description: string;
  badge: 'Award' | 'Open Source' | 'Speaking' | 'Certification';
}

export const ROLES = [
  'Creative Developer',
  'UI/UX Architect',
  'Full-Stack Engineer',
  'Motion Enthusiast',
];

export const TECH_STACK = [
  'React 19',
  'TypeScript',
  'Next.js',
  'WebGL / Three.js',
  'CSS Scroll-Driven',
  'Node.js',
  'GraphQL',
  'Figma',
  'Tailwind CSS',
  'Vite',
  'PostgreSQL',
  'Docker',
];

export const PROJECTS: Project[] = [
  {
    id: 'nebula-studio',
    title: 'Nebula Studio',
    subtitle: 'Real-time collaborative 3D shader & scene editor',
    category: 'AI & 3D',
    year: '2026',
    description:
      'A browser-native 3D node-graph studio that lets designers author GLSL shaders visually and collaborate in real time via WebRTC.',
    highlights: [
      '60fps WebGL2 viewport with custom post-processing pipeline',
      'CRDT-backed multiplayer cursor and node-graph sync',
      'Exportable React Three Fiber components in one click',
    ],
    tags: ['React', 'TypeScript', 'WebGL2', 'WebRTC'],
    accent: 'from-indigo-500/30 via-purple-500/20 to-cyan-500/30',
    liveUrl: 'https://example.com/nebula',
    repoUrl: 'https://github.com',
  },
  {
    id: 'aether-ds',
    title: 'Aether Design System',
    subtitle: 'Accessible, token-driven component library for fintech',
    category: 'Design Systems',
    year: '2025',
    description:
      'Architected a multi-brand design system serving 14 product squads with automated Figma-to-CSS token pipelines and WCAG AAA contrast guarantees.',
    highlights: [
      'Zero-runtime CSS variables with automatic dark/light theming',
      '45+ headless-inspired accessible primitives',
      'Reduced UI regression bugs by 62% across 300k+ monthly users',
    ],
    tags: ['React', 'CSS Tokens', 'Storybook', 'Playwright'],
    accent: 'from-cyan-500/30 via-sky-500/20 to-emerald-500/30',
    liveUrl: 'https://example.com/aether',
    repoUrl: 'https://github.com',
  },
  {
    id: 'pulse-analytics',
    title: 'Pulse Telemetry',
    subtitle: 'High-frequency observability dashboard for edge APIs',
    category: 'Web Apps',
    year: '2025',
    description:
      'Streaming analytics platform capable of rendering 100k+ live data points per second using Canvas-accelerated sparklines and Web Workers.',
    highlights: [
      'Sub-16ms frame budget during live WebSocket bursts',
      'Custom query builder with instant keyboard shortcuts (Cmd+K)',
      'Saved 40% bandwidth via binary Protobuf streaming',
    ],
    tags: ['React', 'Web Workers', 'Canvas', 'WebSockets'],
    accent: 'from-amber-500/30 via-orange-500/20 to-rose-500/30',
    liveUrl: 'https://example.com/pulse',
    repoUrl: 'https://github.com',
  },
  {
    id: 'synth-voice',
    title: 'SynthVoice AI',
    subtitle: 'Conversational audio workspace with live waveform',
    category: 'AI & 3D',
    year: '2026',
    description:
      'Low-latency voice-to-voice AI assistant featuring an interactive WebAudio FFT visualizer and real-time transcript annotations.',
    highlights: [
      'Streaming WebAudio API visualizer with 120Hz interpolation',
      'Barge-in voice activity detection under 180ms',
      'Keyboard-first command palette for power users',
    ],
    tags: ['React', 'WebAudio', 'TypeScript', 'Streaming'],
    accent: 'from-fuchsia-500/30 via-pink-500/20 to-indigo-500/30',
    liveUrl: 'https://example.com/synthvoice',
    repoUrl: 'https://github.com',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Senior Frontend & Motion Engineer',
    company: 'Lumina Labs',
    period: '2024 — Present',
    summary:
      'Leading the core web experience and interactive product storytelling for next-gen developer tools.',
    achievements: [
      'Rebuilt the flagship web app with React 19 & CSS scroll-driven animations, lifting Lighthouse performance to 99.',
      'Mentored 6 engineers on accessible motion, compositor-only animations, and design-system architecture.',
    ],
  },
  {
    id: 'exp-2',
    role: 'UI/UX Developer',
    company: 'Veloce Cloud',
    period: '2022 — 2024',
    summary:
      'Designed and shipped real-time cloud infrastructure dashboards and a unified component library.',
    achievements: [
      'Created an interactive topology map that cut incident triage time by 35%.',
      'Established automated visual regression testing across 40+ core UI components.',
    ],
  },
  {
    id: 'exp-3',
    role: 'Frontend Engineer',
    company: 'PixelCraft Studio',
    period: '2020 — 2022',
    summary:
      'Built bespoke marketing sites, interactive product launches, and WebGL experiences for global brands.',
    achievements: [
      'Delivered 12+ award-winning responsive web experiences with custom micro-interactions.',
      'Optimized asset pipelines, reducing median First Contentful Paint by 48%.',
    ],
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach-1',
    title: 'Site of the Day — Developer Portfolio',
    issuer: 'Awwwards',
    year: '2026',
    metric: '9.4 / 10',
    description:
      'Recognized for creative layout, compositor-first scroll animations, and accessibility.',
    badge: 'Award',
  },
  {
    id: 'ach-2',
    title: '1st Place — Global AI & Web Hackathon',
    issuer: 'Devpost / Google Cloud',
    year: '2025',
    metric: '1,200+ Teams',
    description:
      'Built a real-time collaborative 3D shader studio powered by WebGL2 and streaming AI.',
    badge: 'Award',
  },
  {
    id: 'ach-3',
    title: 'Open Source Maintainer',
    issuer: 'GitHub',
    year: '2024 — 2026',
    metric: '4.8k+ Stars',
    description:
      'Created and maintain lightweight React motion hooks and accessible UI primitives.',
    badge: 'Open Source',
  },
  {
    id: 'ach-4',
    title: 'Keynote Speaker — Modern CSS Motion',
    issuer: 'React Summit',
    year: '2025',
    metric: '800+ Attendees',
    description:
      'Presented practical patterns for CSS Scroll-Driven Animations and @starting-style.',
    badge: 'Speaking',
  },
];
