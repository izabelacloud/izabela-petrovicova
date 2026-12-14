import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import social from '../data/social';
import LanguageSwitcher from './LanguageSwitcher';
export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="end">
      <div>
        <Link to="/">
          Izabela Petrovicova<span>.</span>
        </Link>
        <LanguageSwitcher />
      </div>
      <nav>
        {['profile', 'adventures', 'destinations', 'work', 'contact'].map(
          (p, i) => (
            <Link key={p} to={'/' + p}>
              {t(
                [
                  'site.about',
                  'nav.adventures',
                  'nav.worldMap',
                  'nav.work',
                  'nav.contact',
                ][i],
              )}
            </Link>
          ),
        )}
      </nav>
      <div className="networks">
        {Object.entries(social).map(([k, url], i) => (
          <a key={k} href={url}>
            {
              [
                'LinkedIn',
                'GitHub',
                'Instagram',
                'X',
                'Strava',
                'Spotify',
                'YouTube',
                'Trailblazer',
              ][i]
            }
          </a>
        ))}
      </div>
    </footer>
  );
}
