import fs from 'node:fs/promises';
await fs.mkdir('src/assets', { recursive: true });
const photos = [
  {
    file: 'residential.jpg',
    id: '816198',
    author: 'Kyla Rose Rockola',
    source:
      'https://www.pexels.com/photo/white-concrete-house-under-cloudy-sky-816198/',
    alt: 'Cream-coloured residential house with a tiled roof, green lawn and palm trees',
  },
  {
    file: 'labadi.jpg',
    id: '1667324532788-cc134ba4aa15',
    author: 'Oswald Elsaboath',
    source: 'https://unsplash.com/photos/n3bzBrClKX4',
    alt: 'Balconies and landscaped grounds at Labadi Beach in Accra, Ghana',
  },
  {
    file: 'architecture.jpg',
    id: '1780417819796-c28f3951a39c',
    author: 'Roger Starnes Sr',
    source: 'https://unsplash.com/photos/RUzB3yHxM3E',
    alt: 'A modern office building framed by trees',
  },
  {
    file: 'facilities.jpg',
    id: '1437326300822-01d8f13c024f',
    author: 'Verne Ho',
    source: 'https://unsplash.com/photos/MwW-zrkYSIU',
    alt: 'A cleaner maintaining a spacious building interior',
  },
  {
    file: 'engineering.jpg',
    id: '1747004066130-c6531b74d353',
    author: 'Siwawut Phoophinyo',
    source: 'https://unsplash.com/photos/Jrjhyhpo9Rw',
    alt: 'An excavator at an earthworks site',
  },
];
await Promise.all(
  photos.map(async (p) => {
    const response = await fetch(
      p.file === 'residential.jpg'
        ? 'https://images.pexels.com/photos/816198/pexels-photo-816198.jpeg'
        : `https://images.unsplash.com/photo-${p.id}?auto=format&fit=crop&w=1800&q=85&fm=jpg`,
    );
    if (!response.ok) throw new Error(`${p.file}: ${response.status}`);
    await fs.writeFile(
      `src/assets/${p.file}`,
      Buffer.from(await response.arrayBuffer()),
    );
    console.log(`Downloaded ${p.file}`);
  }),
);
await fs.writeFile(
  'src/assets/credits.json',
  JSON.stringify(
    photos.map((p) => ({
      ...p,
      license:
        p.file === 'residential.jpg' ? 'Pexels License' : 'Unsplash License',
      ...(p.file === 'residential.jpg'
        ? {
            licenseUrl: 'https://www.pexels.com/license/',
            width: 5690,
            height: 3793,
          }
        : {}),
      illustrative: true,
      replaceWithClientPhotography: true,
    })),
    null,
    2,
  ),
);
const fontLicense = await fetch(
  'https://raw.githubusercontent.com/google/fonts/main/ofl/archivo/OFL.txt',
);
if (fontLicense.ok)
  await fs.writeFile('public/fonts/Archivo-OFL.txt', await fontLicense.text());
