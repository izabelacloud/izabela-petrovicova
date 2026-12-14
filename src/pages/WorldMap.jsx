import { country, title, note, date } from '../i18n/format';
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { geoEqualEarth, geoPath, geoGraticule10 } from 'd3-geo';
import { feature } from 'topojson-client';
import topology from 'world-atlas/countries-110m.json';
import Navigation from '../components/Navigation';
import { Relief } from '../components/ClimbJourney';
import { sports, photoUrl } from '../data/sports';
import { atlas } from '../data/atlas';
import './Atlas.css';
import useMapCamera from './useMapCamera';
import { Credit } from '../components/Landscape';

const colours = {
  Climbing: '#ffb275',
  Diving: '#77d8de',
  Running: '#f3b3ac',
  Skiing: '#bbcdfc',
};
const projection = geoEqualEarth().fitExtent(
  [
    [15, 12],
    [985, 520],
  ],
  { type: 'Sphere' },
);
const path = geoPath(projection);
const land = feature(topology, topology.objects.countries).features.map(
  (c) => ({ ...c, outline: path(c) }),
);
const grid = path(geoGraticule10());
const countryName = (name) =>
  ({ USA: 'United States of America', 'North Macedonia': 'Macedonia' })[name] ||
  name;

const countries = atlas
  .filter((e) => e.kind === 'Countries')
  .map((l) => ({ ...l, xy: projection(l.coordinates) }));
const visited = new Map(countries.map((l) => [countryName(l.country), l]));
const activities = [
  ...atlas.filter((e) => e.terrain).reverse(),
  ...Object.values(sports).flat(),
].map((e) => ({ ...e, xy: projection(e.coordinates) }));
const tiny = countries.filter(
  (l) => !land.some((c) => c.properties.name === countryName(l.country)),
);
const key = (k) => (k === 'Skiing' ? 'adventures.skiingLabel' : 'site.' + k);

function Deck({ items, selected, choose, dismiss, mode, onMode, returnState }) {
  const { t } = useTranslation();
  if (!selected) return null;
  const pos = items.indexOf(selected);
  const route = selected.terrain
    ? '/adventures/mountains/' + selected.slug
    : '/adventures/' + selected.kind.toLowerCase() + '?entry=' + selected.id;
  return (
    <section className="deck" aria-live="polite">
      <div className="pinHeading">
        <small style={{ color: colours[selected.kind] }}>
          {t(key(selected.kind))} · {country(selected.country)}
        </small>
        <button
          className="dismissPin"
          onClick={dismiss}
          aria-label={t('common.back')}
        >
          ×
        </button>
      </div>
      <Relief
        item={selected}
        compact
        mode={mode}
        onMode={onMode}
        photo={
          selected.terrain ? null : (
            <figure className="peakPhoto">
              <img src={photoUrl(selected.photo)} alt={title(selected)} />
              <figcaption>
                <Credit item={selected} />
              </figcaption>
            </figure>
          )
        }
      />
      <div className="deckCopy">
        <h2>
          <Link to={route} state={returnState}>
            {title(selected)}
          </Link>
        </h2>
        <p>
          {[
            selected.terrain
              ? t(
                  selected.summitted
                    ? 'adventureCategory.' +
                        (selected.statusLabel || 'summitted')
                    : 'adventureCategory.attempted',
                )
              : '',
            selected.date
              ? date(selected.date)
              : selected.dates.map(date).join(' · '),
            selected.elevation,
            selected.distance,
            selected.depth ? t('site.depth') + ' ' + selected.depth + ' m' : '',
            note(selected.note),
          ]
            .filter(Boolean)
            .join(' · ')}
        </p>
      </div>
      <Link className="openEntry" to={route} state={returnState}>
        {t('site.read')} <span>→</span>
      </Link>
      {items.length > 1 && (
        <div className="stack">
          <button
            aria-label={t('site.previous')}
            onClick={() =>
              choose(items[(pos + items.length - 1) % items.length])
            }
          >
            ←
          </button>
          <span>
            {pos + 1} / {items.length}
          </span>
          <button
            aria-label={t('site.next')}
            onClick={() => choose(items[(pos + 1) % items.length])}
          >
            →
          </button>
        </div>
      )}
    </section>
  );
}

// History keys keep browser Back independent of other map visits.
const views = new Map();
export default function WorldMapPage() {
  const location = useLocation();
  const saved = views.get(location.key) ?? location.state?.mapView;
  const [mode, setMode] = useState(saved?.mode ?? 'Photo');
  const [pin, setPin] = useState(
    saved?.pin ?? new URLSearchParams(location.search).has('peak'),
  );

  const { t, i18n } = useTranslation();
  const [params] = useSearchParams();
  const slug = location.pathname.split('/')[2];
  const initial = activities.find(
    (a) =>
      String(a.id) === params.get('entry') ||
      (a.terrain && a.slug === params.get('peak')),
  );
  const [filter, setFilter] = useState(
    saved?.filter ??
      (Object.hasOwn(colours, params.get('activity'))
        ? params.get('activity')
        : 'All'),
  );
  const mountains = filter === 'Climbing';
  const [focus, setFocus] = useState(
    saved?.focus ??
      (initial?.country ||
        countries.find((c) => c.slug === slug)?.country ||
        ''),
  );
  const [choice, setChoice] = useState(saved ? saved.choice : initial?.id);
  const [hover, setHover] = useState('');
  const { zoom, center, handlers, points, move } = useMapCamera(saved?.view);
  const snapshot = { view: { zoom, center }, filter, choice, focus, mode, pin };
  useEffect(() => {
    if (views.size >= 32 && !views.has(location.key))
      views.delete(views.keys().next().value);
    views.set(location.key, {
      view: { zoom, center },
      filter,
      choice,
      focus,
      mode,
      pin,
    });
  }, [location.key, zoom, center, filter, choice, focus, mode, pin]);

  const allowed = activities.filter(
    (a) => filter === 'All' || a.kind === filter,
  );
  const target = allowed.find((a) => a.id === choice);
  const items = allowed.filter((a) =>
    pin && target ? a.xy.join() === target.xy.join() : a.country === focus,
  );
  const selected = items.find((a) => a.id === choice) || items[0];
  const active = selected ? focus : hover.country || focus;
  const preview = !selected && allowed.includes(hover) ? hover : null;
  const highlight = countries.find((c) => c.country === active);
  const returnState = {
    originMap: location.pathname + location.search,
    mapView: { ...snapshot, choice: selected?.id ?? choice },
  };
  const groups = new Map();
  for (const a of allowed) {
    const k = a.xy.join();
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(a);
  }
  const shownCountries = mountains
    ? countries.filter((c) => allowed.some((a) => a.country === c.country))
    : countries;
  function dismiss() {
    setChoice(null);
    setFocus('');
    setHover('');
    setPin(false);
    setMode('Photo');
  }
  function choose(a, exact = pin) {
    setMode('Photo');
    setPin(exact && a.kind !== 'Countries');
    setFocus(a.country);
    setChoice(a.id);
    setHover('');
    if (zoom > 1) move(zoom, a.xy);
  }
  function resize(z) {
    move(z, z === 1 ? [500, 267] : selected?.xy || highlight?.xy || center);
  }
  function reset() {
    setFocus('');
    setChoice(null);
    setHover('');
    setFilter('All');
    setMode('Photo');
    setPin(false);
    resize(1);
  }
  const w = 1000 / zoom,
    h = 534 / zoom;
  function control(a) {
    return {
      role: 'button',
      tabIndex: 0,
      'aria-label': title(a),
      onFocus: () => setHover(a),
      onBlur: () => setHover(''),
      onMouseEnter: () => {
        if (!points.current.size) setHover(a);
      },
      onMouseLeave: () => setHover(''),
      onClick: (event) => {
        // Choose the closest marker when adjacent touch targets overlap.
        const svg = event.currentTarget.ownerSVGElement;
        if (!svg || a.kind === 'Countries' || !event.detail)
          return choose(a, true);
        const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(
          svg.getScreenCTM().inverse(),
        );
        const distance = (row) => Math.hypot(row.xy[0] - p.x, row.xy[1] - p.y);
        const closest = allowed.reduce(
          (best, row) => (distance(row) < distance(best) ? row : best),
          a,
        );
        choose(closest, true);
      },
      onKeyDown: (e) => {
        if (['Enter', ' '].includes(e.key)) {
          e.preventDefault();
          choose(a, true);
        }
      },
    };
  }
  return (
    <main className="expeditionHome atlas">
      <Navigation />
      <div className="atlasWrap">
        <div className="atlasHead">
          <h1>
            {t('nav.worldMap')}
            <span>.</span>
          </h1>
          <div className="layers">
            {['All', ...Object.keys(colours)].map((k) => (
              <button
                key={k}
                aria-pressed={filter === k}
                onClick={() => {
                  setFilter(k);
                  dismiss();
                }}
              >
                {colours[k] && <i style={{ background: colours[k] }} />}
                {t(key(k))}
              </button>
            ))}
          </div>
        </div>
        <div className="atlasGrid">
          <div className="mapPanel">
            <svg
              viewBox={[center[0] - w / 2, center[1] - h / 2, w, h].join(' ')}
              aria-label={t('nav.worldMap')}
              {...handlers}
            >
              <defs>
                <linearGradient id="visited" x2="0.25" y2="1">
                  <stop stopColor="#f2f4f6" />
                  <stop offset="1" stopColor="#91a9bd" />
                </linearGradient>
                <radialGradient id="sea">
                  <stop stopColor="#24374c" />
                  <stop offset="1" stopColor="#101d2c" />
                </radialGradient>
              </defs>
              <path
                d={path({ type: 'Sphere' })}
                fill="url(#sea)"
                stroke="#b3e5fa44"
              />
              <path
                d={grid}
                stroke="#a6d5ed20"
                fill="none"
                strokeWidth={0.65 / zoom}
              />
              {land.map((c) => {
                const found = visited.get(c.properties.name);
                const hit = shownCountries.includes(found) ? found : null;
                return (
                  <path
                    key={c.id || c.properties.name}
                    d={c.outline}
                    fill={
                      hit
                        ? active === hit.country
                          ? '#ffc085'
                          : 'url(#visited)'
                        : '#415469'
                    }
                    stroke="#0a253a"
                    strokeWidth={0.75 / zoom}
                    {...(hit ? control(hit) : {})}
                  />
                );
              })}
              {tiny
                .filter((l) => shownCountries.includes(l))
                .map((l) => (
                  <circle
                    key={l.slug}
                    cx={l.xy[0]}
                    cy={l.xy[1]}
                    r={5 / zoom}
                    fill={active === l.country ? '#ffc085' : '#cadbe7'}
                    {...control(l)}
                  />
                ))}
              {[...groups.values()].map((group) => {
                const a = group.includes(selected) ? selected : group[0];
                return (
                  <g
                    key={a.xy.join()}
                    transform={
                      'translate(' + a.xy + ') scale(' + 1 / zoom + ')'
                    }
                    {...control(a)}
                  >
                    <circle r="11" fill={colours[a.kind]} fillOpacity=".13" />
                    <circle
                      r={group.length > 1 ? 6 : 4.8}
                      stroke="#112a41"
                      strokeWidth="1.6"
                      fill={colours[a.kind]}
                    />
                  </g>
                );
              })}
              {highlight && (
                <circle
                  pointerEvents="none"
                  cx={(selected || hover || highlight).xy[0]}
                  cy={(selected || hover || highlight).xy[1]}
                  r={11 / zoom}
                  fill="none"
                  stroke="white"
                  strokeWidth={2 / zoom}
                />
              )}
            </svg>
            <div className="chartTools">
              <span>{active ? country(active) : t('site.select')}</span>
              <button
                onClick={() => resize(Math.max(1, zoom / 2))}
                aria-label={t('map.zoomOut')}
                disabled={zoom === 1}
              >
                −
              </button>
              <button
                onClick={() => resize(Math.min(16, zoom * 2))}
                aria-label={t('map.zoomIn')}
                disabled={zoom === 16}
              >
                +
              </button>
              <button onClick={reset}>{t('site.reset')}</button>
            </div>
            {focus && !items.length && !preview && (
              <div className="countryFocus">
                <svg viewBox="0 0 1000 534" aria-hidden="true">
                  <path d={grid} stroke="#92caca55" fill="none" />
                  {land.map((c) => (
                    <path
                      key={c.id || c.properties.name}
                      d={c.outline}
                      fill={
                        visited.get(c.properties.name)?.country === focus
                          ? '#ffbe87'
                          : '#537789'
                      }
                    />
                  ))}
                  <circle
                    cx={countries.find((c) => c.country === focus).xy[0]}
                    cy={countries.find((c) => c.country === focus).xy[1]}
                    r="20"
                    stroke="#ffbe87"
                    strokeWidth="8"
                    fill="none"
                  />
                </svg>
                <div>
                  <small>{t('outdoors.visited')}</small>
                  <h2>{country(focus)}</h2>
                </div>
              </div>
            )}
          </div>
          <aside className="atlasSide">
            <Deck
              mode={preview ? 'Photo' : mode}
              onMode={setMode}
              dismiss={dismiss}
              returnState={returnState}
              items={
                preview ? allowed.filter((a) => a.country === active) : items
              }
              selected={preview || selected}
              choose={choose}
            />
            {mountains ? (
              <section className="countryIndex peakIndex">
                <h2>
                  {t('site.climbs')} <span>{allowed.length}</span>
                </h2>
                <div>
                  {allowed.map((a) => (
                    <button
                      key={a.id}
                      aria-pressed={a.id === selected?.id}
                      onClick={() => choose(a, true)}
                    >
                      <span>
                        {title(a)}
                        <small>
                          {date(a.date)} · {a.elevation}
                        </small>
                      </span>
                      <span
                        aria-label={t(
                          a.summitted
                            ? 'adventureCategory.' +
                                (a.statusLabel || 'summitted')
                            : 'adventureCategory.attempted',
                        )}
                      >
                        {a.summitted ? '●' : '○'}
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            ) : (
              <section className="countryIndex">
                <h2>
                  {t('site.regions')} <span>{countries.length}</span>
                </h2>
                <div>
                  {[...countries]
                    .sort((a, b) =>
                      country(a.country).localeCompare(
                        country(b.country),
                        i18n.resolvedLanguage,
                      ),
                    )
                    .map((l) => (
                      <button
                        key={l.slug}
                        {...control(l)}
                        aria-pressed={active === l.country}
                      >
                        <span>{country(l.country)}</span>
                        <span>
                          {Object.keys(colours)
                            .filter((k) =>
                              allowed.some(
                                (a) => a.country === l.country && a.kind === k,
                              ),
                            )
                            .map((k) => (
                              <i
                                title={t(key(k))}
                                key={k}
                                style={{ background: colours[k] }}
                              />
                            ))}
                        </span>
                      </button>
                    ))}
                </div>
              </section>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}
