type ProjectLink = { label: string; href: string };

export type Project = {
  id: string;
  title: string;
  description: string;
  detail: string;
  links: ProjectLink[];
  contribution?: boolean;
  org?: string;
};

export const workGroups: { id: string; label: string; projects: Project[] }[] = [
  {
    id: 'personal',
    label: 'My projects',
    projects: [
      {
        id: 'minerva',
        title: 'Minerva',
        description: 'A compiler for a C-like language written in C++',
        detail: 'Minerva is a toy C-like compiler (and a course group project) written in C++, named after the Roman goddess of wisdom. The target architecture is MIPS and it uses a 3AC IR.',
        links: [{ label: 'View on GitHub', href: 'https://github.com/tokio-drift/minerva' }],
      },
      {
        id: 'raccoon',
        title: 'RACCOON',
        description: 'Reliable and Consistent Cybersecurity Operations Over Network',
        detail: 'A network forensics tool and a course project. Give it a saved network capture (.pcap or .pcapng) and it helps you understand the conversations inside it, recover supported files, and review the evidence in a local browser dashboard or report.',
        links: [{ label: 'View on GitHub', href: 'https://github.com/tokio-drift/raccoon' }],
      },
      {
        id: 'lethe',
        title: 'Lethe',
        description: 'A memory allocator written in C.',
        detail: 'Lethe manages free blocks, merges neighbouring ones when they’re released, and keeps a small cache per thread. If you’ve ever wondered what happens after a call to malloc, this is a good place to poke around.',
        links: [{ label: 'View on GitHub', href: 'https://github.com/peopleig/Lethe' }],
      },
      {
        id: 'hermes',
        title: 'Hermes',
        description: 'A distributed task queue written in Go.',
        detail: 'Hermes hands jobs to workers and uses leases to keep work moving if a worker drops out. Prometheus metrics give you a view into what the queue is doing.',
        links: [{ label: 'View on GitHub', href: 'https://github.com/peopleig/Hermes' }],
      },
      {
        id: 'hyperion',
        title: 'Hyperion',
        description: 'A feature-packed image editor that runs on any browser',
        detail: 'Hyperion is a browser-based photo editor built with React. It supports global tonal and color adjustments, selective local masking, crop/rotate tools, multi-image workflow, and export in common web formats.',
        links: [{ label: 'View on GitHub', href: 'https://github.com/tokio-drift/hyperion' }],
      },
      {
        id: 'deepfake',
        title: 'Deepfake Audio',
        description: 'A model written to detect AI/Machine generated audio using ResNet34',
        detail: 'A lab course group project in Python which uses modified ResNet34 to differentiate between natural and artificial audio. The result of a LOT of literature reviews.',
        links: [{ label: 'View on GitHub', href: 'https://github.com/peopleig/deepfake-audio-detection' }],
      },
      {
        id: 'moneta',
        title: 'Moneta',
        description: 'Mixture of cache-conditional experts for efficient mobile device inference',
        detail: 'This project reproduces the key ideas from the paper "Mixture of Cache-Conditional Experts for Efficient Mobile Device Inference" using a synthetic router-logit simulation.',
        links: [{ label: 'View on GitHub', href: 'https://github.com/peopleig/moneta' }],
      },
      {
        id: 'footy-widget',
        title: 'footy.',
        description: 'A desktop widget for my incessant need to check the score',
        detail: 'Gets you persistent desktop widget cards, a score indicator on your status bar, popups for important events in the match, and a normal app for configuring everything and viewing extra details.',
        links: [{ label: 'View on GitHub', href: 'https://github.com/peopleig/footy-widget' }],
      },
      // {
      //   id: 'reminder-widget',
      //   title: 'Minder',
      //   description: 'A desktop home for reminders I’d otherwise forget.',
      //   detail: 'This started with a simple idea: a reminder has a better chance of working if it stays where I can see it.',
      //   links: [{ label: 'View on GitHub', href: 'https://github.com/peopleig/reminder-widget' }],
      // },
    ],
  },
  {
    id: 'contributions',
    label: 'Contributions',
    projects: [
      {
        id: 'vortexdb',
        title: 'VortexDB',
        description: 'A lightweight, vector database built from scratch in Rust',
        detail: 'Currently working on different issues. Started working with building the Python client.',
        links: [{ label: 'Upstream repository', href: 'https://github.com/sdslabs/VortexDB' }],
        contribution: true,
        org: 'SDSLabs',
      },
    ],
  },
];

export const reading = {
  current: 'Mother Mary Comes to Me',
  author: 'Arundhati Roy',
  favourites: ['Sherlock Holmes', 'Angels and Demons (Dan Brown)', "Robert Ludlum's books"],
};

export const contactEmail = 'patelprachet@gmail.com';

export const socials = [
  { label: 'GitHub', icon: 'github', href: 'https://github.com/peopleig' },
  { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/prachetpatel07/' },
];
