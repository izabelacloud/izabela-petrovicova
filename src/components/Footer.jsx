import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import social from '../data/social';

const links = {
  profile: 'site.about',
  '#expeditions': 'site.exp',
  'adventures/running': 'site.Running',
  'adventures/skiing': 'adventures.skiingLabel',
  'adventures/diving': 'site.Diving',
  destinations: 'nav.worldMap',
  contact: 'nav.contact',
};
const networks = {
  instagram: 'Instagram',
  strava: 'Strava',
  youtube: 'YouTube',
  spotify: 'Spotify',
  twitter: 'X',
  linkedin: 'LinkedIn',
  github: 'GitHub',
  trailblazer: 'Trailblazer',
};

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="end">
      <div>
        <Link to="/" className="signature">
          <img src="/ip.svg" width="62" alt="" />
          <span>
            Izabela Petrovicova<em>.</em>
          </span>
        </Link>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}
        >
          {t('site.top')} ↑
        </button>
      </div>
      <nav>
        {Object.entries(links).map(([path, key]) => (
          <Link key={path} to={'/' + path}>
            {t(key)}
          </Link>
        ))}
      </nav>
      <div className="networks">
        {Object.entries(networks).map(([key, name]) => (
          <a key={key} href={social[key]}>
            {name}
          </a>
        ))}
      </div>
    </footer>
  );
}
