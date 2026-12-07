import architecture from '../assets/architecture.jpg';
import facilities from '../assets/facilities.jpg';
import engineering from '../assets/engineering.jpg';
import labadi from '../assets/labadi.jpg';
import residential from '../assets/residential.jpg';

/** Licensed illustrative stock, never evidence of company work. */
export const photos = {
  residential: {
    src: residential,
    alt: 'Cream-coloured residential house with a tiled roof, green lawn and palm trees',
    author: 'Kyla Rose Rockola',
    source:
      'https://www.pexels.com/photo/white-concrete-house-under-cloudy-sky-816198/',
    notice: 'Illustrative residential property.',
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
