import type { ImageMetadata } from 'astro';

type PhotoNotes = { alt: string; title?: string; caption?: string };
type Photo = PhotoNotes & { image: ImageMetadata; order: number };

const notes: Record<string, Record<number, PhotoNotes>> = {
  Banaras: {
    1: { alt: 'The bow of a wooden boat points out across a gray river toward a hazy shore.' },
    2: { alt: 'A row of bicycles parked beside a busy street, photographed in black and white.' },
    3: { alt: 'Painted boats sit on still water beneath a pale yellow sky.' },
  },
  Cozy: {
    1: { alt: 'A pair of glasses sits in front of yarn and glowing colored lights.' },
    2: { alt: 'Glowing bulbs illuminate balls of yarn on a knitted blanket in warm red light.' },
    3: { alt: 'Red and green bulbs cast light across a ball of yarn and folded knitwear.' },
    4: { alt: 'Balls of yarn rest on textured knitting beside a string of colored lights.' },
  },
  Events: {
    1: { alt: 'A performer in green raises an arm against a dark red stage backdrop.' },
    2: { alt: 'A singer holds a microphone beneath warm lights onstage.' },
    3: { alt: 'A guitarist’s silhouette stands against blue and purple stage lights.' },
    4: { alt: 'A small figure stands onstage beneath tall beams of light in a black-and-white scene.' },
    5: { alt: 'Yellow stage light pours down over a guitarist.' },
  },
  People: {
    1: { alt: 'A figure dissolves into red and white streaks against a dark background.' },
    2: { alt: 'A person walks past storefronts along a shadowy sidewalk.' },
    3: { alt: 'A person turns amid bright red motion blur against a black background.' },
  },
  Product: {
    1: { alt: 'Three round cookies sit on white paper over a wooden board.' },
    2: { alt: 'A red rose tops a white cake in an otherwise black-and-white photograph.' },
    3: { alt: 'An overhead view of a pale green cake decorated with red roses.' },
    4: { alt: 'A striped cup with a straw casts a shadow on a gray surface.' },
    5: { alt: 'A single cookie sits against a pattern of black and white circles.' },
  },
};

const images = import.meta.glob<ImageMetadata>('../../assets/photos/*/web/*.webp', { eager: true, import: 'default' });
const collections = new Map<string, Photo[]>();

for (const [path, image] of Object.entries(images)) {
  const match = path.match(/\/([^/]+)\/web\/(\d+)\.webp$/);
  if (!match) continue;

  const [, name, number] = match;
  const order = Number(number);
  const photos = collections.get(name) ?? [];
  const details = notes[name]?.[order];
  photos.push({ ...details, alt: details?.alt ?? `${name}, photo ${order}`, image, order });
  collections.set(name, photos);
}

export const photoCollections = Array.from(collections, ([name, photos]) => ({
  name,
  photos: photos.sort((a, b) => a.order - b.order),
})).sort((a, b) => a.name.localeCompare(b.name));
