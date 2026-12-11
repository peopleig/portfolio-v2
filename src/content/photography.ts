import type { ImageMetadata } from 'astro';

type PhotoNotes = { alt: string; title?: string; caption?: string };
type Photo = PhotoNotes & { image: ImageMetadata; order: number };

const notes: Record<string, Record<number, PhotoNotes>> = {
  Banaras: {
    1: { alt: 'It\'s a wooden boat, and I edited it B&W. Kuch khaas nai hein.' },
    2: { alt: 'Lovely pattern of cycle rickshaws. Probably my first decent street pic.' },
    3: { alt: 'Lot of boats, lot of water.' },
  },
  Cozy: {
    1: { alt: 'Through the looking glass' },
    2: { alt: 'Cute bespectacled yarn cuddling with the blanket that consumed its multicolored brothers and sisters.' },
    3: { alt: 'Try hard Pinterest aesthetique. I added towels to the shot.' },
    4: { alt: 'Holy unnatural blur.' },
  },
  Events: {
    1: { alt: 'Editing this was probably the worst 10 minutes of my life. The amount of colors in here that just I cannot see is insane.' },
    2: { alt: 'I like this one. I got lucky with the light between his hands.' },
    3: { alt: 'Lovely' },
    4: { alt: 'I do not remember what angle I took this at' },
    5: { alt: 'Best editing session ever.' },
  },
  People: {
    1: { alt: 'HOLY SHIT.' },
    2: { alt: 'HOLYY SHIT.' },
    3: { alt: 'The lone survivor from an army of at least 150 long expo pics' },
  },
  Product: {
    1: { alt: 'Biscoff cookies' },
    2: { alt: 'I have been told this is too edited to be too red. I don\'t see the issue.' },
    3: { alt: 'I am told this cake is green??' },
    4: { alt: 'Noice' },
    5: { alt: 'Black and White Choco Cookies' },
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
