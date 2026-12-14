import Contact from './Contact';
import Landscape from '../components/Landscape';
import expeditions from '../data/expeditions';
import { date } from '../i18n/format';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import portrait from '../assets/ip2.jpg';
import stats from '../data/stats';
import StatDisplay from '../components/StatDisplay';
import languages from '../i18n/languages';
const shasta = expeditions.filter((e) => e.terrain === 'shasta');

export default function Home() {
  const { t, i18n } = useTranslation();
  return (
    <article className="profile">
      <div className="bio">
        <img src={portrait} alt="Izabela Petrovicova" />
        <div>
          <h2>{t('about.hook')}</h2>
          <p>{t('story.roots')}</p>
          <p>{t('site.peace')}</p>
          <p>{t('site.goal')}</p>
          <div className="actions">
            <Link to="/#expeditions">{t('site.explore')} →</Link>
            <Link to="/destinations">{t('nav.worldMap')} →</Link>
          </div>
        </div>
      </div>
      <section className="returns">
        <div>
          <h2>{t('story.tries')}</h2>
          <ol>
            {shasta.map((entry, i) => (
              <li key={entry.slug}>
                <Link to={'/adventures/mountains/' + entry.slug}>
                  {date(entry.date)} →
                </Link>
                <p>{t(['story.first', 'story.second', 'story.third'][i])}</p>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <Landscape item={shasta[2]} />
          <blockquote>{t('story.quote')}</blockquote>
        </div>
      </section>
      <div className="actions">
        <Link to="/adventures/mountains">{t('site.archive')} →</Link>
        <Link to="/adventures">{t('site.allAdv')} →</Link>
      </div>
      <h2>{t('site.beyond')}</h2>
      <div className="offTrail">
        <section>
          <h3>{t('site.sea')}</h3>
          <p>{t('site.water')}</p>
          <Link to="/adventures/diving">{t('site.dives')} →</Link>
          <Link to="/adventures/skiing">{t('adventures.skiingLabel')} →</Link>
        </section>
        <section>
          <h3>{t('site.Running')}</h3>
          <p>{t('site.race')}</p>
          <Link to="/adventures/running">{t('site.runs')} →</Link>
        </section>
        <section>
          <h3>{t('site.tech')}</h3>
          <p>{t('site.summary')}</p>
          <Link to="/work">{t('nav.work')} →</Link>
        </section>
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
      <section className="storyContact">
        <div>
          <h2>{t('story.question')}</h2>
          <p>{t('site.hope')}</p>
        </div>
        <Contact embedded />
      </section>
    </article>
  );
}
