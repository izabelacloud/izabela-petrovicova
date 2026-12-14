import locations from './locations';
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
const trips = locations.map((l) => ({
  ...l,
  kind: 'Countries',
  title: l.country,
}));
export const atlas = [...trips, ...activities, ...climbs].map((item, id) => ({
  ...item,
  id,
}));
export { date as dateLabel } from '../i18n/format';
