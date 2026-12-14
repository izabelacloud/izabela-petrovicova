import locations from '../data/locations';
import i18n from './index';
const codes =
  'AL AR AU AT BR BG CA CL CN CO CR HR CU CY CZ DK EG FJ FR PF DE GR HU IS IN ID IT JP MY MX MC ME MA NP NL NZ MK NO PA PE PL PT RO RU RS SK ES LK SE CH TZ TH TC US AE GB UY VN'.split(
    ' ',
  );
const regions = new Map(locations.map((l, i) => [l.country, codes[i]]));
const language = () => i18n.resolvedLanguage || 'en';
const displays = new Map();
export function country(name) {
  const lang = language();
  if (!regions.has(name) || lang === 'en') return name;
  if (!displays.has(lang))
    displays.set(lang, new Intl.DisplayNames(lang, { type: 'region' }));
  return displays.get(lang).of(regions.get(name));
}
export function date(value) {
  return value
    .split(' to ')
    .map((v) => {
      if (v === 'Present') return i18n.t('site.present');
      if (/^\d{4}$/.test(v)) return v;
      const month = /^\d{4}-\d\d$/.test(v);
      const [day, m, y] = v.split('-');
      const d = month
        ? new Date(v + '-01T00:00:00Z')
        : new Date(
            Date.UTC(
              +y,
              'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'
                .split(' ')
                .indexOf(m),
              +day,
            ),
          );
      return isNaN(d)
        ? v
        : d.toLocaleDateString(language() === 'en' ? 'en-GB' : language(), {
            year: 'numeric',
            month: 'short',
            day: month ? undefined : 'numeric',
            timeZone: 'UTC',
          });
    })
    .join(' – ');
}
export function field(item, key) {
  return i18n.t('expeditions.items.' + item.slug + '.' + key, {
    defaultValue: item[key] || '',
  });
}
export function title(item) {
  return item.terrain
    ? field(item, 'title')
    : item.kind === 'Countries' || item.title === item.country
      ? country(item.country)
      : item.title.replace(/,$/, '');
}
export function note(value) {
  return value
    ?.replace('Personal best', i18n.t('site.pb'))
    .replace('Four dives logged', i18n.t('site.four'));
}
