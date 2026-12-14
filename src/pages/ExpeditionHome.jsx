import {
  MountainIcon,
  DivingIcon,
  RunningIcon,
  SkiingIcon,
} from '../components/AdventureIcons';
import Footer from '../components/Footer';
import SportsLinks from '../components/SportsLinks';
import Navigation from '../components/Navigation';
import { useTranslation } from 'react-i18next';
import ClimbJourney from '../components/ClimbJourney';
import Contact from './Contact';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import portrait from '../assets/ip2.jpg';
import dawn from '../assets/expeditions/dawn.jpg';
import ice from '../assets/expeditions/ice.jpg';
import night from '../assets/expeditions/night.jpg';
import './ExpeditionHome.css';

const scenes = [
  { image: dawn, label: 'sun' },
  { image: ice, label: 'snow' },
  { image: night, label: 'stars' },
];
const stories = {
  'mount-kosciuszko':
    'After the glaciers of the Alps, I was looking forward to walking up Australia’s highest mountain on a trail. The wind had other plans. Of all the things I remember about the summit, the sharp, cold gusts come first.',
  'mont-blanc-via-trois-monts':
    'Two days after climbing the Breithorn, my first 4,000-metre peak in the Alps, I set out for the summit of Mont Blanc via the Trois Monts route. We moved in two rope teams of three. There were crevasses to cross and a wall so steep I was on all fours. By the end of that 16-hour day, I’d used just about everything I’d practised on the glaciers in Washington.',
  'mt-shasta':
    'I knew the lower slopes from two trips that ended short of the summit. This time I was alone. I climbed through the night and into the next day with an ice axe and crampons. It took 16 hours on the mountain and three years from my first attempt.',
  aconcagua:
    'Twelve of us started the expedition in December. By the time I stood on the summit on the second day of the new year, there were three of us. The temperature had dropped to −30°C. I’d spent months preparing on Shasta, Whitney and Rainier, and here I was, higher than I’d ever been.',
  'kala-patthar':
    'On 18 April I reached Everest Base Camp. The next morning I was climbing again before sunrise, this time up Kala Patthar. That extra morning gave me the view I’d come all that way for, the first light catching the summit of Everest.',
  'mt-kilimanjaro':
    'Kilimanjaro was my first multi-day expedition above 5,000 metres. We spent six days gaining altitude. The last stretch took us up steep, loose scree in the dark, over the crater rim and on to Uhuru Peak in time to see the sun come up.',
};
export default function ExpeditionHome() {
  const [scene, setScene] = useState(0);
  const { t, i18n } = useTranslation();
  return (
    <>
      <div className="expeditionHome" lang={i18n.resolvedLanguage}>
        <main>
          <section id="home">
            <div className="landscape" aria-hidden="true">
              {scenes.map(({ image }, i) => (
                <img
                  key={image}
                  className={scene === i ? 'active' : ''}
                  src={image}
                  alt=""
                  fetchPriority={i === 0 ? 'high' : 'low'}
                />
              ))}
            </div>
            <Navigation home />
            <div className="intro">
              <div className="label">
                <span>
                  {t('home.calloutMountaineerLabel')} <i />{' '}
                  {t('home.calloutSkierLabel')} <i />{' '}
                  {t('home.calloutRunnerLabel')}
                </span>
                <i />
                <span>
                  PADI Divemaster <i /> {t('site.adventurer')}
                </span>
              </div>
              <h1>
                Izabela
                <br />
                Petrovicova<span>.</span>
              </h1>
              <div className="meet">
                <Link to="/profile" aria-label={t('site.about')}>
                  <img src={portrait} alt="" width="80" height="80" />
                </Link>
                <div>
                  <p>{t('site.introduction')}</p>
                  <Link to="/profile">
                    {t('story.title')} <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
              <div
                className="homePaths"
                role="group"
                aria-label={t('nav.adventures')}
              >
                <a href="#/#expeditions">
                  <MountainIcon aria-hidden="true" />
                  {t('site.exp')}
                </a>
                <Link to="/adventures/diving">
                  <DivingIcon aria-hidden="true" />
                  {t('adventures.divingLabel')}
                </Link>
                <Link to="/adventures/running">
                  <RunningIcon aria-hidden="true" />
                  {t('outdoors.running')}
                </Link>
                <Link to="/adventures/skiing">
                  <SkiingIcon aria-hidden="true" />
                  {t('adventures.skiingLabel')}
                </Link>
              </div>
            </div>
            <div className="base">
              <a href="#/#expeditions" className="scroll">
                <svg
                  viewBox="0 0 20 32"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <rect x="1" y="1" width="18" height="30" rx="9" />
                  <path d="M10 7v6" />
                </svg>
                {t('site.scroll')}
              </a>
              <div
                className="scenes"
                role="group"
                aria-label={t('site.landscape')}
              >
                {scenes.map(({ image, label }, i) => (
                  <button
                    key={image}
                    aria-label={t('site.' + label)}
                    aria-pressed={scene === i}
                    onClick={() => setScene(i)}
                  >
                    <img alt="" src={image} />
                  </button>
                ))}
              </div>
            </div>
          </section>
          <section id="expeditions">
            <ClimbJourney stories={stories} />
            <div className="archive" id="journey-end">
              <Link to="/destinations?activity=Climbing">
                {t('site.climbs')} · {t('nav.worldMap')}
              </Link>
              <Link to="/adventures">{t('site.allAdv')}</Link>
              <Link to="/destinations">{t('nav.worldMap')}</Link>
            </div>
          </section>
          <section id="about" className="pad">
            <img loading="lazy" src={portrait} alt="Izabela Petrovicova" />
            <div>
              <div className="label">{t('site.about')}</div>
              <h2>{t('home.heroEyebrow')} Izabela.</h2>
              <p>{t('site.peace')}</p>
              <p>{t('site.hope')}</p>
              <p>{t('site.goal')}</p>
              <Link className="cta" to="/profile">
                {t('story.title')} →
              </Link>
            </div>
          </section>
          <section id="beyond" className="pad">
            <div className="label">{t('site.life')}</div>
            <h2>{t('site.beyond')}</h2>
            <SportsLinks />
          </section>
        </main>
        <footer className="pad" id="contact">
          <div className="label">{t('nav.contact')}</div>
          <h2>{t('contact.sendButton')}</h2>
          <p>{t('contact.subtitle')}</p>
          <Contact embedded />
        </footer>
      </div>
      <Footer />
    </>
  );
}
