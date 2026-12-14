import trips from './travelStops.json';
import activities from './activities.json';
import expeditions from './expeditions';
import { parseFirstDate } from '../utils/helpers';

const climbs = expeditions
  .filter((e) => e.terrain)
  .map((e) => {
    const dates = [...e.date.split(' to '), e.summitted && e.summitDate]
      .filter(Boolean)
      .map((d) => parseFirstDate(d))
      .filter(Boolean)
      .map(
        (d) =>
          d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'),
      );
    return {
      ...e,
      kind: 'Climbing',
      country: e.location.split(', ').at(-1),
      dates: [...new Set(dates)],
    };
  });
export const atlas = [...trips, ...activities, ...climbs].map((item, id) => ({
  ...item,
  id,
}));
export const dateLabel = (d) =>
  d.length === 4
    ? d
    : new Date(d + '-01T00:00:00Z').toLocaleDateString('en-GB', {
        year: 'numeric',
        month: 'short',
        timeZone: 'UTC',
      });
export const transit = new Set(
  trips.filter((x) => x.kind === 'Transit').map((x) => x.country),
);
