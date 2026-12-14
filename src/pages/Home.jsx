import Contact from './Contact';
import Landscape from '../components/Landscape';
import expeditions from '../data/expeditions';
import { date } from '../i18n/format';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import portrait from '../assets/ip2.jpg';
import stats from '../data/stats';
import StatDisplay from '../components/StatDisplay';
import SportsLinks from '../components/SportsLinks';
const shasta = expeditions.filter((e) => e.terrain === 'shasta');

export default function Home() {
  const { t } = useTranslation();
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
      <section className="chapters">
        <div>
          <h2>{t('outdoors.start')}</h2>
          <p>{t('outdoors.trail')}</p>
          <p>{t('outdoors.ice')}</p>
          <Link to="/adventures/mountains/dead-woman-s-pass-inca-trail">
            Inca Trail · 2015 →
          </Link>
        </div>
        <Landscape item={expeditions.find((e) => e.terrain === 'inca')} />
      </section>
      <section className="chapters reverseChapter">
        <div>
          <h2>Kala Patthar &amp; Aconcagua</h2>
          <p>{t('outdoors.high')}</p>
          <Link to="/adventures/mountains/aconcagua">Aconcagua · 2024 →</Link>
        </div>
        <Landscape item={expeditions.find((e) => e.terrain === 'kala')} />
      </section>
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
      <section className="chapters reverseChapter">
        <div>
          <h2>Breithorn &amp; Mont Blanc</h2>
          <p>{t('outdoors.alps')}</p>
          <Link to="/adventures/mountains/mont-blanc-via-trois-monts">
            Mont Blanc · 2025 →
          </Link>
        </div>
        <Landscape item={expeditions.find((e) => e.terrain === 'blanc')} />
      </section>
      <div className="actions">
        <Link to="/adventures/mountains">{t('site.archive')} →</Link>
        <Link to="/adventures">{t('site.allAdv')} →</Link>
      </div>
      <h2>{t('site.beyond')}</h2>
      <SportsLinks />
      <StatDisplay stats={stats} />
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
