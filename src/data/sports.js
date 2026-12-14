import { atlas } from './atlas';
export const pictures = {
  diving: [1, 4, 3, 5, 2],
  running: [10, 7, 8],
  skiing: [11, 14, 18],
};
const photos = {
  1: '1544551763-46a013bb70d5',
  2: '1546026423-cc4642628d2b',
  3: '1582967788606-a171c1080cb0',
  4: '1544551763-77ef2d0cfc6c',
  5: '1546500840-ae38253aba9b',
  7: '1552674605-db6ffd4facb5',
  8: '1476480862126-209bfaa8edc8',
  10: '1452626038306-9aae5e071dd3',
  11: '1551698618-1dfe5d97d256',
  14: '1517299321609-52687d1bc55a',
  18: '1486911278844-a81c5267e227',
};
export const photoSource = (id) =>
  'https://images.unsplash.com/photo-' + photos[id];
export const photoUrl = (id) => '/sports/' + id + '.webp';
export const sports = Object.fromEntries(
  Object.entries(pictures).map(([sport, images]) => {
    const items = atlas.filter((a) => a.kind.toLowerCase() === sport);
    if (sport !== 'skiing')
      items.sort((a, b) => b.dates.at(-1).localeCompare(a.dates.at(-1)));
    return [
      sport,
      items.map((a, i) => ({ ...a, photo: images[i % images.length] })),
    ];
  }),
);
