import architecture from '../assets/architecture.jpg';
import facilities from '../assets/facilities.jpg';
import engineering from '../assets/engineering.jpg';
import labadi from '../assets/labadi.jpg';
import construction from '../assets/construction.jpg';

/** Licensed illustrative stock, never evidence of company work. */
export const photos = {
  construction: {
    src: construction,
    alt: 'Reinforced concrete building frames and tower cranes at a construction site',
    author: 'Нурлан',
    source:
      'https://www.pexels.com/photo/white-and-brown-concrete-buildings-under-construction-13672589/',
    notice: 'Illustrative construction site.',
  },
  labadi: {
    src: labadi,
    alt: 'Balconies and landscaped grounds at Labadi Beach in Accra, Ghana',
    author: 'Oswald Elsaboath',
    source: 'https://unsplash.com/photos/n3bzBrClKX4',
    notice: 'Illustrative architecture in Accra, Ghana.',
  },
  architecture: {
    src: architecture,
    alt: 'Contemporary commercial building with sun-shading fins and landscaped grounds',
    author: 'Roger Starnes Sr',
    source: 'https://unsplash.com/photos/RUzB3yHxM3E',
  },
  facilities: {
    src: facilities,
    alt: 'A cleaner maintaining the floor of a light-filled public interior',
    author: 'Verne Ho',
    source: 'https://unsplash.com/photos/MwW-zrkYSIU',
  },
  engineering: {
    src: engineering,
    alt: 'A tracked excavator with its bucket resting on an earthworks site',
    author: 'Siwawut Phoophinyo',
    source: 'https://unsplash.com/photos/Jrjhyhpo9Rw',
  },
} as const;
export type PhotoKey = keyof typeof photos;
