import { useLayoutEffect, lazy, Suspense, useRef, useState } from 'react';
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
export function Relief({ item }) {
  return (
    <Suspense fallback={<p>Loading terrain…</p>}>
      <Terrain item={item} />
    </Suspense>
  );
}
export default function ClimbJourney({ stories }) {
  const [params] = useSearchParams();
  const [index, setIndex] = useState(() =>
    Math.max(
      0,
      climbs.findIndex((e) => e.slug === (params.get('climb') || 'aconcagua')),
    ),
  );
  const list = useRef(null);
  const item = climbs[index];
  useLayoutEffect(() => {
    const el = list.current;
    const entry = el.children[index];
    el.scrollTop = entry.offsetTop - (el.clientHeight - entry.clientHeight) / 2;
  }, [index]);
  return (
    <div className="journey">
      <div className="chooser">
        <input
          type="range"
          min="0"
          max={climbs.length - 1}
          step="1"
          value={index}
          aria-label="Climbing timeline"
          aria-orientation="vertical"
          aria-valuetext={dates(item) + ' ' + item.title}
          onChange={(e) => setIndex(Number(e.target.value))}
        />
        <div ref={list} className="dates">
          {climbs.map((e, i) => (
            <button
              key={e.slug}
              aria-current={i === index ? 'step' : undefined}
              onClick={() => setIndex(i)}
            >
              <span>{dates(e).split(' to ')[0]}</span>
              {shortName(e)}
            </button>
          ))}
        </div>
      </div>
      <div className="stage" aria-live="polite">
        <h3>{shortName(item)}</h3>
        <Facts item={item} />
        <Relief item={item} />
        <p>{stories[item.slug] || item.moment}</p>
        <Link to={'/adventures/mountains/' + item.slug}>
          Read the full entry
        </Link>
      </div>
    </div>
  );
}
