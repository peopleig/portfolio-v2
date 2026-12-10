import pangong from '../../assets/photos/pangong-lake.webp';
import stars from '../../assets/photos/starry-night.webp';
import rooftop from '../../assets/photos/rooftop.webp';
import clock from '../../assets/photos/clock.webp';
import suits from '../../assets/photos/suits.webp';
import cake from '../../assets/photos/cake.webp';

type ProjectLink = { label: string; href: string };

export type Project = {
  id: string;
  title: string;
  colour: 'pink' | 'blue' | 'yellow' | 'mint';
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
        colour: 'pink',
        description: 'A memory allocator written in C.',
        detail: 'Lethe manages free blocks, merges neighbouring ones when they’re released, and keeps a small cache per thread. If you’ve ever wondered what happens after a call to malloc, this is a good place to poke around.',
        links: [{ label: 'View on GitHub', href: 'https://github.com/peopleig/Lethe' }],
      },
      {
        id: 'hermes',
        title: 'Hermes',
        colour: 'blue',
        description: 'A distributed task queue written in Go.',
        detail: 'Hermes hands jobs to workers and uses leases to keep work moving if a worker drops out. Prometheus metrics give you a view into what the queue is doing.',
        links: [{ label: 'View on GitHub', href: 'https://github.com/peopleig/Hermes' }],
      },
      {
        id: 'footy-widget',
        title: 'Footy Widget',
        colour: 'yellow',
        description: 'A little desktop widget for checking football scores.',
        detail: 'I check the score too often, especially when United are playing. A widget gives me somewhere to look without opening another tab.',
        links: [{ label: 'View on GitHub', href: 'https://github.com/peopleig/footy-widget' }],
      },
      {
        id: 'reminder-widget',
        title: 'Reminder Widget',
        colour: 'mint',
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
        colour: 'mint',
        description: 'A sample entry for a contribution to a storage engine.',
        detail: 'This is where the write-up will explain the problem, the part I worked on, and what changed in the project. The link opens the upstream repository.',
        links: [{ label: 'Upstream repository', href: 'https://github.com/sdslabs/VortexDB' }],
        draft: true,
      },
      {
        id: 'club-project',
        title: 'Club project',
        colour: 'pink',
        description: 'A sample entry for work on a student dev club project.',
        detail: 'This space is for a short story about building something with other people and a link to the work when the write-up is ready.',
        links: [],
        draft: true,
      },
    ],
  },
];

export const photos = [
  {
    title: 'Pangong Lake',
    image: pangong,
    alt: 'A yellow scooter on a rocky shore, with blue water and mountains behind it.',
    caption: 'The yellow scooter makes the whole frame for me. Everything else is blue or grey, right down to the stones on the shore.',
  },
  {
    title: 'A Starry Night',
    image: stars,
    alt: 'Stars scattered across a dark blue night sky beside a silhouette of tree branches.',
    caption: 'This is a photo you have to sit with for a second. The longer I look, the more stars I notice.',
  },
  {
    title: 'The Rooftop',
    image: rooftop,
    alt: 'A black-and-white silhouette of peaked roofs and chimneys beneath low clouds.',
    caption: 'From up here, there’s almost nothing in the frame except the roofline and the sky. That was enough.',
  },
];

export const collagePhotos = [
  ...photos,
  {
    title: 'Red Alarm',
    image: clock,
    alt: 'A round alarm clock in silhouette against a bright red backdrop.',
    caption: 'An ordinary alarm clock, with the light doing almost all the work.',
  },
  {
    title: 'Suits',
    image: suits,
    alt: 'Four people in dark suits walk away from the camera in black and white.',
    caption: 'Four people walking into hard afternoon light. I liked the way their shadows broke up the pavement.',
  },
  {
    title: 'Chocolate Cake',
    image: cake,
    alt: 'A chocolate cake topped with berries, with a brass goblet in the background.',
    caption: 'A little still life with cake, berries, and a goblet catching the light.',
  },
];

export const reading = {
  current: 'The Remains of the Day',
  author: 'Kazuo Ishiguro',
  favourites: ['Earthsea', 'Piranesi', 'The Hobbit'],
};

export const socials = [
  { label: 'GitHub', href: 'https://github.com/peopleig' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/prachetpatel07/' },
];
