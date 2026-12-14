import TrailRail from './TrailRail';
import { date, field } from '../i18n/format';
import { useTranslation } from 'react-i18next';
import { useLayoutEffect, lazy, Suspense, useRef, useState } from 'react';
import Landscape, { Credit } from './Landscape';
import { Link, useSearchParams } from 'react-router-dom';
import expeditions from '../data/expeditions';
import './Journey.css';
const Terrain = lazy(() => import('./Terrain'));
const chronological = expeditions.filter(
  (e) => e.category === 'mountains' && e.terrain,
);
const shortName = (e) =>
  e.terrain === 'root' ? 'Root Glacier' : field(e, 'title');
const dates = (e) => date(e.date);
export function Facts({ item }) {
  const { t } = useTranslation();
  const trek = ['inca', 'ciudad', 'root', 'base', 'kala'].includes(
    item.terrain,
  );
  return (
    <div className="facts">
      <p>
        {field(item, 'location')} · {item.elevation}
      </p>
      <p>
        {dates(item)}
        {item.summitted && item.summitDate
          ? ' · ' +
            t(
              trek
                ? 'adventureCategory.reached'
                : 'adventureCategory.summitted',
            ) +
            ' ' +
            date(item.summitDate)
          : ' · ' + t('site.turn')}
      </p>
      {item.subtitle && <p>{field(item, 'subtitle')}</p>}
    </div>
  );
}
export function Relief({
  item,
  compact = false,
  photo,
  mode: controlledMode,
  onMode,
}) {
  const { t } = useTranslation();
  const [localMode, setLocalMode] = useState('Photo');
  const mode = controlledMode ?? localMode;
  const setMode = onMode ?? setLocalMode;
  const showPhoto = !compact || mode === 'Photo';
  return (
    <div className={'viewPair' + (compact ? ' compactView' : '')}>
      {compact && (
        <div className="viewSwitch">
          {['Photo', 'Terrain'].map((label) => (
            <button
              key={t('site.' + label.toLowerCase())}
              aria-pressed={mode === label}
              onClick={() => setMode(label)}
            >
              {t('site.' + label.toLowerCase())}
            </button>
          ))}
        </div>
      )}
      {showPhoto && (photo ?? <Landscape item={item} />)}
      {(!compact || !showPhoto) && <TerrainView item={item} />}
    </div>
  );
}
function TerrainView({ item }) {
  const { t } = useTranslation();
  return (
    <Suspense fallback={<div className="relief">{t('site.terrain')}…</div>}>
      <Terrain item={item} />
    </Suspense>
  );
}
const recent = [...chronological].reverse();
const last = chronological.length - 1;
const year = (e) =>
  [...new Set(e.date.split(' to ').map((d) => d.slice(-4)))].join('–');
function scrollToEntry(element, i) {
  const span = element.offsetHeight - element.firstElementChild.offsetHeight;
  window.scrollTo({
    top:
      window.scrollY + element.getBoundingClientRect().top + (span * i) / last,
    behavior: 'instant',
  });
}
export default function ClimbJourney({ stories }) {
  const { t, i18n } = useTranslation();
  const [newest, setNewest] = useState(
    () =>
      typeof sessionStorage === 'undefined' ||
      sessionStorage.getItem('mountainOrder') !== 'oldest',
  );
  const climbs = newest ? recent : chronological;
  const [params] = useSearchParams();
  const [index, setIndex] = useState(0);
  const section = useRef(null);
  const item = climbs[index];

  useLayoutEffect(() => {
    const root = section.current;
    let pending = 0;
    function measure() {
      pending = 0;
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
      if (!pending) pending = window.requestAnimationFrame(measure);
    }
    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(pending);
    };
  }, []);
  const requested = params.get('climb');
  useLayoutEffect(() => {
    const i = (
      sessionStorage.getItem('mountainOrder') === 'oldest'
        ? chronological
        : recent
    ).findIndex((c) => c.slug === requested);
    if (i >= 0) scrollToEntry(section.current, i);
  }, [requested]);
  function pick(i) {
    setIndex(i);
    scrollToEntry(section.current, i);
  }
  return (
    <div className="journey" ref={section}>
      <div className="journeyFrame">
        <Landscape item={item} backdrop />
        <div className="journeyBar">
          <div className="label">{t('site.exp')}</div>
          <button
            className="switchOrder"
            onClick={() => {
              sessionStorage.setItem(
                'mountainOrder',
                newest ? 'oldest' : 'newest',
              );
              setNewest(!newest);
              pick(0);
            }}
          >
            ⇅ {t(newest ? 'site.newest' : 'site.oldest')}
          </button>
          <select
            value={index}
            aria-label={t('site.jump')}
            onChange={(e) => pick(+e.target.value)}
          >
            {climbs.map((e, i) => (
              <option value={i} key={e.slug}>
                {year(e)} · {shortName(e)}
              </option>
            ))}
          </select>
          <a href="#/#journey-end">{t('site.skip')}</a>
        </div>
        <div className="journeyBody">
          <TrailRail
            count={climbs.length}
            index={index}
            pick={pick}
            start={year(climbs[0])}
            end={year(climbs[last])}
            label={t('site.timeline')}
            value={dates(item) + ' ' + shortName(item)}
          />
          <div className="journeyText" aria-live="polite">
            <div className="where">
              {field(item, 'location')} · {item.elevation}
            </div>
            <h2>{shortName(item)}</h2>
            <div className="when">
              {dates(item)}
              {!item.summitted
                ? ' · ' + t('site.turn')
                : item.summitDate !== item.date
                  ? ' · ' +
                    t('adventureCategory.reached') +
                    ' ' +
                    date(item.summitDate)
                  : ''}
            </div>
            <p>
              {(i18n.resolvedLanguage === 'en' && stories[item.slug]) ||
                [field(item, 'moment'), field(item, 'challenge')].join(' ')}
            </p>
            <Link to={'/adventures/mountains/' + item.slug}>
              {t('site.read')}
            </Link>
          </div>
          <div className="terrainInset">
            <TerrainView item={item} />
          </div>
        </div>
        <div className="journeyBottom">
          <div className="entryControl">
            <button disabled={index === 0} onClick={() => pick(index - 1)}>
              {t('site.previous')}
            </button>
            <span>
              {String(index + 1).padStart(2, '0')} / {climbs.length}
            </span>
            <button disabled={index === last} onClick={() => pick(index + 1)}>
              {t('site.next')}
            </button>
          </div>
          <Credit item={item} />
        </div>
      </div>
    </div>
  );
}
