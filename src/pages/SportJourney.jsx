import { Credit } from '../components/Landscape';
import { useLayoutEffect, useRef, useState } from 'react';
import { Link, useSearchParams, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { date, title, country, note } from '../i18n/format';
import { sports, photoUrl } from '../data/sports';
import divingCerts from '../data/divingCerts';
import TrailRail from '../components/TrailRail';
import Navigation from '../components/Navigation';
import Locator from '../components/Locator';

function scrollTo(root, i, last) {
  const distance = root.offsetHeight - root.firstElementChild.offsetHeight;
  window.scrollTo({
    top:
      window.scrollY + root.getBoundingClientRect().top + (distance * i) / last,
    behavior: 'instant',
  });
}

export default function SportJourney({ sport }) {
  const { t } = useTranslation();
  const { state } = useLocation();
  const [params] = useSearchParams();
  const entries = sports[sport];
  const last = entries.length - 1;
  const [reverse, setReverse] = useState(false);
  const list = reverse ? [...entries].reverse() : entries;
  const initial = Math.max(
    0,
    entries.findIndex((e) => String(e.id) === params.get('entry')),
  );
  const [index, setIndex] = useState(initial);
  const section = useRef(null);
  const item = list[index];
  const ski = sport === 'skiing';
  const end = useRef(null);
  const label = t('outdoors.' + sport);
  useLayoutEffect(() => {
    const root = section.current;
    scrollTo(root, initial, last);
    let frame;
    function measure() {
      const span = root.offsetHeight - root.firstElementChild.offsetHeight;
      if (span > 0)
        setIndex(
          Math.min(
            last,
            Math.max(
              0,
              Math.round((-root.getBoundingClientRect().top / span) * last),
            ),
          ),
        );
    }
    function schedule() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    }
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [initial, last]);
  function pick(i) {
    setIndex(i);
    scrollTo(section.current, i, last);
  }
  return (
    <main className={'expeditionHome sports ' + sport}>
      <div ref={section} className="journey" style={{ '--steps': last }}>
        <div className="journeyFrame">
          <img key={item.id} alt="" src={photoUrl(item.photo)} />
          <Navigation />
          <div className="journeyBar">
            <h1>{label}</h1>
            {!ski && (
              <button
                className="switchOrder"
                onClick={() => {
                  setReverse(!reverse);
                  pick(0);
                }}
              >
                ⇅ {t(reverse ? 'site.oldest' : 'site.newest')}
              </button>
            )}
            <select
              value={index}
              aria-label={t('site.select')}
              onChange={(e) => pick(+e.target.value)}
            >
              {list.map((a, i) => (
                <option key={a.id} value={i}>
                  {ski ? '' : a.dates.at(-1).slice(0, 4) + ' · '}
                  {title(a)}
                </option>
              ))}
            </select>
            <button
              className="skipSport"
              onClick={() =>
                end.current.scrollIntoView({ behavior: 'instant' })
              }
            >
              {t('site.skip')}
            </button>
          </div>
          <div className="journeyBody">
            <TrailRail
              sport={sport}
              count={list.length}
              index={index}
              pick={pick}
              start={ski ? '01' : list[0].dates.at(-1).slice(0, 4)}
              end={ski ? list.length : list[last].dates.at(-1).slice(0, 4)}
              label={label}
              value={title(item)}
            />
            <div className="journeyText" aria-live="polite">
              <div className="where">
                {item.title === item.country ? label : country(item.country)}
              </div>
              <h2>{title(item)}</h2>
              <div className="when">
                {[item.dates.map(date).join(' · '), item.distance]
                  .filter(Boolean)
                  .join(' · ')}
              </div>
              {item.depth && (
                <p>
                  {t('site.depth')} · <strong>{item.depth} m</strong>
                </p>
              )}
              <p className="placeDescription">{t('places.p' + item.photo)}</p>
              {item.note && <p>{note(item.note)}</p>}
              <Link
                to={'/destinations?entry=' + item.id}
                state={
                  state?.mapView?.choice === item.id
                    ? { mapView: state.mapView }
                    : null
                }
              >
                {t('nav.worldMap')} →
              </Link>
            </div>
            <Locator coordinates={item.coordinates} />
          </div>
          <div className="journeyBottom">
            <div className="entryControl">
              <button disabled={!index} onClick={() => pick(index - 1)}>
                {t('site.previous')}
              </button>
              <span>
                {String(index + 1).padStart(2, '0')} / {list.length}
              </span>
              <button disabled={index === last} onClick={() => pick(index + 1)}>
                {t('site.next')}
              </button>
            </div>
            <Credit item={item} />
          </div>
        </div>
      </div>
      <section ref={end} className="afterSport">
        <h2>{label}</h2>
        <p>
          {t(
            sport === 'running'
              ? 'site.race'
              : ski
                ? 'outdoors.snow'
                : 'outdoors.water',
          )}
        </p>
        {sport === 'diving' && (
          <details>
            <summary>{t('adventureCategory.divingCertsHeading')}</summary>
            <ul>
              {divingCerts.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </details>
        )}
        <Link className="cta" to="/adventures">
          {t('site.allAdv')} →
        </Link>
      </section>
    </main>
  );
}
