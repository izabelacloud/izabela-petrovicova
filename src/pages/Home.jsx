import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import portrait from '../assets/ip2.jpg';
import stats from '../data/stats';
import StatDisplay from '../components/StatDisplay';
import languages from '../i18n/languages';
export default function Home() {
  const { t, i18n } = useTranslation();
  return (
    <article className="profile">
      <div className="bio">
        <img src={portrait} alt="Izabela Petrovicova" />
        <div>
          <h2>{t('about.hook')}</h2>
          <p>{t('site.summary')}</p>
          <p>{t('about.personal')}</p>
          <p>
            {t('about.sameInstinct')} {t('about.explore')} {t('about.horizon')}
          </p>
          <div className="actions">
            <Link to="/work">{t('nav.work')} →</Link>
            <Link to="/adventures">{t('nav.adventures')} →</Link>
          </div>
        </div>
      </div>
      <StatDisplay stats={stats} />
      <h2>{t('languages.heading')}</h2>
      <p>{t('languages.subtitle')}</p>
      <div className="actions">
        {languages.map((l) => (
          <button
            key={l.code}
            lang={l.code}
            aria-pressed={l.code === i18n.resolvedLanguage}
            onClick={() => i18n.changeLanguage(l.code)}
          >
            {l.nativeName}
          </button>
        ))}
      </div>
      <blockquote>{t('home.closingQuote')}</blockquote>
    </article>
  );
}
