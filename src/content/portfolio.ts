type ProjectLink = { label: string; href: string };

export type Project = {
  id: string;
  title: string;
  description: string;
  detail: string;
  links: ProjectLink[];
  draft?: boolean;
};

export const workGroups: { id: string; label: string; projects: Project[] }[] = [
  {
    id: 'personal',
    label: 'My projects',
    projects: [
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
        id: 'footy-widget',
        title: 'Footy Widget',
        description: 'A little desktop widget for checking football scores.',
        detail: 'I check the score too often, especially when United are playing. A widget gives me somewhere to look without opening another tab.',
        links: [{ label: 'View on GitHub', href: 'https://github.com/peopleig/footy-widget' }],
      },
      {
        id: 'reminder-widget',
        title: 'Reminder Widget',
        description: 'A desktop home for reminders I’d otherwise forget.',
        detail: 'This started with a simple idea: a reminder has a better chance of working if it stays where I can see it.',
        links: [{ label: 'View on GitHub', href: 'https://github.com/peopleig/reminder-widget' }],
      },
    ],
  },
  {
    id: 'contributions',
    label: 'Contributions',
    projects: [
      {
        id: 'vortexdb',
        title: 'VortexDB',
        description: 'A sample entry for a contribution to a storage engine.',
        detail: 'This is where the write-up will explain the problem, the part I worked on, and what changed in the project. The link opens the upstream repository.',
        links: [{ label: 'Upstream repository', href: 'https://github.com/sdslabs/VortexDB' }],
        draft: true,
      },
      {
        id: 'club-project',
        title: 'Club project',
        description: 'A sample entry for work on a student dev club project.',
        detail: 'This space is for a short story about building something with other people and a link to the work when the write-up is ready.',
        links: [],
        draft: true,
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
