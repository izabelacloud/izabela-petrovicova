import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navigation from './Navigation';
import locations from '../data/locations';
import expeditions from '../data/expeditions';
import { country, field, date } from '../i18n/format';
import ice from '../assets/expeditions/ice.jpg';
import dawn from '../assets/expeditions/dawn.jpg';
import night from '../assets/expeditions/night.jpg';
export default function Banner() {
  const { pathname, state } = useLocation();
  const [, page, category, slug] = pathname.split('/');
  const { t } = useTranslation();
  const climb = expeditions.find(
    (e) => e.terrain && e.slug === slug && e.category === category,
  );
  const place = locations.find((l) => l.slug === category);
  const titles = {
    profile: 'story.title',

    contact: 'contact.sendButton',
    destinations: 'site.world',
    adventures: 'nav.adventures',
  };
  let title = t(titles[page] || 'notFound.heading'),
    label = 'Izabela Petrovicova',
    parent = '/',
    back = t('nav.home');
  if (page === 'destinations') {
    label = t('site.journal');
    if (place) {
      title = country(place.country);
      parent = '/destinations';
      back = t('nav.worldMap');
    }
  }
  if (page === 'adventures' && category) {
    parent = '/adventures';
    back = t('nav.adventures');
    label = t('nav.adventures');
    title = t(
      {
        mountains: 'adventures.mountainsLabel',
        diving: 'site.Diving',
        skiing: 'adventures.skiingLabel',
        running: 'site.Running',
      }[category] || 'notFound.heading',
    );
    if (climb) {
      parent = state?.originMap || '/?climb=' + climb.slug + '#expeditions';
      back = state?.originMap?.startsWith('/destinations')
        ? t('nav.worldMap')
        : t('site.exp');
      title = field(climb, 'title');
      label = field(climb, 'location') + ' · ' + date(climb.date);
    }
  }
  const image = climb
    ? '/landscapes/' + climb.terrain + '.webp'
    : page === 'contact' || category === 'diving'
      ? night
      : page === 'profile' || category === 'running'
        ? dawn
        : ice;
  return (
    <div className="expeditionHome">
      <div
        className="banner"
        style={{
          backgroundImage:
            'linear-gradient(100deg,#08192ce8,#0b1c3070),url(' + image + ')',
        }}
      >
        <Navigation />
        <div className="bannerText">
          <Link to={parent} state={climb ? { mapView: state?.mapView } : null}>
            ← {back}
          </Link>
          <div className="label">{label}</div>
          <h1>
            {title}
            <span>.</span>
          </h1>
        </div>
      </div>
    </div>
  );
}
