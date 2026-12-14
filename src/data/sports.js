import { atlas } from './atlas';
export const photoUrl = (id) => '/places/' + id + '.webp';
export const sports = Object.fromEntries(
  ['skiing', 'running', 'diving'].map((sport) => {
    const items = atlas.filter((a) => a.kind.toLowerCase() === sport);
    if (sport !== 'skiing')
      items.sort((a, b) => b.dates.at(-1).localeCompare(a.dates.at(-1)));
    return [sport, items];
  }),
);
