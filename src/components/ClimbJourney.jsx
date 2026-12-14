import { useLayoutEffect, lazy, Suspense, useRef, useState } from 'react';
import Landscape, { Credit } from './Landscape';
import { Link, useSearchParams } from 'react-router-dom';
import expeditions from '../data/expeditions';
import './Journey.css';
const Terrain = lazy(() => import('./Terrain'));
const climbs = expeditions.filter(
  (e) => e.category === 'mountains' && e.terrain,
);
const shortName = (e) => (e.terrain === 'root' ? 'Root Glacier' : e.title);
const dates = (e) => e.date.replaceAll('-', ' ');
export function Facts({ item }) {
  const trek = ['inca', 'ciudad', 'root', 'base', 'kala'].includes(
    item.terrain,
  );
  return (
    <div className="facts">
      <p>
        {item.location} · {item.elevation}
      </p>
      <p>
        {dates(item)}
        {item.summitted && item.summitDate
          ? ' · ' +
            (trek ? 'Reached ' : 'Summit ') +
            item.summitDate.replaceAll('-', ' ')
          : ' · Turnaround'}
      </p>
      {item.subtitle && <p>{item.subtitle}</p>}
    </div>
  );
}
export function Relief({ item, compact = false }) {
  const [mode, setMode] = useState('Photo');
  const showPhoto = !compact || mode === 'Photo';
  return (
    <div className={'viewPair' + (compact ? ' compactView' : '')}>
      {compact && (
        <div className="viewSwitch">
          {['Photo', 'Terrain'].map((label) => (
            <button
              key={label}
              aria-pressed={mode === label}
              onClick={() => setMode(label)}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      {showPhoto && <Landscape item={item} />}
      {(!compact || !showPhoto) && <TerrainView item={item} />}
    </div>
  );
}
function TerrainView({ item }) {
  return (
    <Suspense fallback={<div className="relief">Loading terrain…</div>}>
      <Terrain item={item} />
    </Suspense>
  );
}
const last = climbs.length - 1;
const nodes = climbs.map((e, i) => [
  32 + 17 * Math.sin(i * 1.32) + 7 * Math.cos(i * 2.7),
  12 + (i / last) * 476,
]);
const trail = nodes.map((pair) => pair.join(',')).join(' ');
const year = (e) => e.date.split(' to ')[0].slice(-4);
function scrollToEntry(element, i) {
  const span = element.offsetHeight - element.firstElementChild.offsetHeight;
  window.scrollTo({
    top:
      window.scrollY + element.getBoundingClientRect().top + (span * i) / last,
    behavior: 'instant',
  });
}
export default function ClimbJourney({ stories }) {
  const [params] = useSearchParams();
  const [index, setIndex] = useState(0);
  const section = useRef(null);
  const item = climbs[index];
  const position = nodes[index];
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
  useLayoutEffect(() => {
    const i = climbs.findIndex((c) => c.slug === params.get('climb'));
    if (i >= 0) scrollToEntry(section.current, i);
  }, [params]);
  function pick(i) {
    setIndex(i);
    scrollToEntry(section.current, i);
  }
  return (
    <div className="journey" ref={section}>
      <div className="journeyFrame">
        <Landscape item={item} backdrop />
        <div className="journeyBar">
          <div className="label">Expeditions</div>
          <select
            value={index}
            aria-label="Jump to a climb"
            onChange={(e) => pick(+e.target.value)}
          >
            {climbs.map((e, i) => (
              <option value={i} key={e.slug}>
                {year(e)} · {shortName(e)}
              </option>
            ))}
          </select>
          <a href="#/#journey-end">Skip timeline</a>
        </div>
        <div className="journeyBody">
          <div className="trailRail">
            <span>{year(climbs[0])}</span>
            <div>
              <svg
                viewBox="0 0 66 500"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <polyline
                  points={trail}
                  stroke="#ffffff70"
                  strokeDasharray="4 5"
                  strokeWidth="2"
                  fill="none"
                />
                <polyline
                  points={nodes
                    .slice(0, index + 1)
                    .map((pair) => pair.join(','))
                    .join(' ')}
                  stroke="#ffae70"
                  strokeWidth="2.6"
                  fill="none"
                />
                {nodes.map(([x, y], i) => (
                  <circle
                    key={i}
                    cx={x}
                    cy={y}
                    r={i === index ? 6 : 3.1}
                    fill={i <= index ? '#ffae70' : 'white'}
                  />
                ))}
              </svg>
              <span
                className="currentStop"
                style={{
                  top: position[1] / 5 + '%',
                  left: (position[0] / 66) * 100 + '%',
                }}
              />
              <input
                type="range"
                min="0"
                max={last}
                step="1"
                value={index}
                aria-label="Climbing timeline"
                aria-orientation="vertical"
                aria-valuetext={dates(item) + ' ' + item.title}
                onChange={(e) => pick(+e.target.value)}
              />
            </div>
            <span>{year(climbs[last])}</span>
          </div>
          <div className="journeyText" aria-live="polite">
            <div className="where">
              {item.location} · {item.elevation}
            </div>
            <h2>{shortName(item)}</h2>
            <div className="when">
              {dates(item)}
              {!item.summitted
                ? ' · Turnaround'
                : item.summitDate !== item.date
                  ? ' · Reached ' + item.summitDate.replaceAll('-', ' ')
                  : ''}
            </div>
            <p>{stories[item.slug] || item.moment}</p>
            <Link to={'/adventures/mountains/' + item.slug}>
              Read the full entry
            </Link>
          </div>
          <div className="terrainInset">
            <TerrainView item={item} />
          </div>
        </div>
        <div className="journeyBottom">
          <div className="entryControl">
            <button disabled={index === 0} onClick={() => pick(index - 1)}>
              Previous
            </button>
            <span>
              {String(index + 1).padStart(2, '0')} / {climbs.length}
            </span>
            <button disabled={index === last} onClick={() => pick(index + 1)}>
              Next
            </button>
          </div>
          <Credit item={item} />
        </div>
      </div>
    </div>
  );
}
