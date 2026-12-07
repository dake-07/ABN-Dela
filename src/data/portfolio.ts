import media from './portfolio-media.json';
import entries from './portfolio-entries.json';

export const filmEntries = entries;

export const films = filmEntries.map((film, index) => ({
  ...film,
  ...media[film.id as keyof typeof media],
  number: String(index + 1).padStart(2, '0'),
}));

export type Film = (typeof films)[number];

export const filmChapters = [
  {
    id: 'exteriors',
    label: 'Homes & exteriors',
    introduction:
      'Building views, courtyards and the spaces beyond the front door.',
  },
  {
    id: 'interiors',
    label: 'Interiors & finishing',
    introduction: 'Rooms, joinery, surfaces and the details you see up close.',
  },
] as const;
