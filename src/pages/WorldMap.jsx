import { country, title, field, note, date } from '../i18n/format';
import { useTranslation } from 'react-i18next';
import { useMemo, useState, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { geoEqualEarth, geoPath, geoGraticule10 } from 'd3-geo';
import { feature } from 'topojson-client';
import topology from 'world-atlas/countries-110m.json';
import WorldMap from '../components/WorldMap';
import { Relief } from '../components/ClimbJourney';
import locations from '../data/locations';
import { atlas, dateLabel } from '../data/atlas';
import './Atlas.css';

const colours = {
  Countries: '#ffb47c',
  Climbing: '#fff',
  Diving: '#4cdbec',
  Running: '#ff7897',
};
const projection = geoEqualEarth().fitExtent(
  [
    [15, 12],
    [985, 520],
  ],
  { type: 'Sphere' },
);
const path = geoPath(projection);
const land = feature(topology, topology.objects.countries).features;
const grid = path(geoGraticule10());
const years = [
  ...new Set(atlas.flatMap((a) => a.dates.map((d) => d.slice(0, 4)))),
].sort();

const countries = [...locations];
const places = atlas.map((e) => ({ ...e, xy: projection(e.coordinates) }));

const countryName = (name) =>
  ({ USA: 'United States of America', 'North Macedonia': 'Macedonia' })[name] ||
  name;
function Silhouette({ item }) {
  const dive = item.kind === 'Diving',
    run = item.kind === 'Running';
  const shape = land.find(
    (c) => c.properties.name === countryName(item.country),
  );
  return (
    <svg viewBox="0 0 320 120" aria-hidden="true" className="atlasArt">
      <circle cx="240" cy="43" r="28" fill={colours[item.kind]} />
      {dive ? (
        <>
          <path
            fill="#2b647b"
            d="M0 38 Q40 24 80 38 T160 38T240 38T320 38V120H0Z"
          />
          <path
            fill="#0e2335"
            d="M60 77q54-46 103-16l32-16-6 30-26-6q-30 24-103 8M118 52l13-17 6 20M0 116l40-17 44 14 98-7 60-18 30 8 48-19v45H0"
          />
          <g fill="none" stroke="#bcecf1">
            <circle cx="55" cy="64" r="4" />
            <circle cx="44" cy="52" r="3" />
          </g>
        </>
      ) : run ? (
        <>
          <path
            fill="#385366"
            d="M0 87L55 52 112 83 184 45 250 83 320 56V120H0Z"
          />
          <path fill="#0c1e30" d="M0 98 Q130 82 320 97V120H0Z" />
          <g
            stroke="#ffd2a5"
            fill="none"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M168 37l-16 27 18 8 9 22M152 64l-15 21-23-6M144 53l13-16 20 19 12-10" />
            <circle fill="#ffd2a5" cx="174" cy="25" r="5" />
          </g>
        </>
      ) : shape ? (
        <path
          fill="#9ebdcc"
          d={geoPath(
            geoEqualEarth().fitExtent(
              [
                [22, 10],
                [290, 110],
              ],
              shape,
            ),
          )(shape)}
        />
      ) : (
        <path
          fill="#638499"
          d="M0 110 68 55 90 79 150 34 222 95 258 65 320 110Z"
        />
      )}
    </svg>
  );
}

function Preview({ item, year }) {
  const { t } = useTranslation();
  const loc = locations.find((l) => l.country === item.country);
  return (
    <aside className="atlasPreview" aria-live="polite">
      {item.terrain ? (
        <Relief item={item} compact />
      ) : (
        <Silhouette item={item} />
      )}
      <div>
        <span>
          {item.kind === 'Countries'
            ? t('site.visits')
            : t('site.' + item.kind) + ' · ' + country(item.country)}
        </span>
        <h2>{title(item)}</h2>
        <p>
          {(item.date && date(item.date)) ||
            item.dates
              .filter((d) => year === 'All years' || d.startsWith(year))
              .map(dateLabel)
              .join(' · ') ||
            t('site.undated')}
        </p>
        {item.terrain && (
          <>
            <p>
              {item.elevation} ·{' '}
              {item.summitted
                ? item.summitDate
                  ? t('adventureCategory.reached') + ' ' + date(item.summitDate)
                  : t('adventureCategory.reached')
                : t('site.turn')}
            </p>
            <p>{field(item, 'moment')}</p>
          </>
        )}
        {item.depth && (
          <p>
            {t('site.depth')} · {item.depth} m
          </p>
        )}
        {item.note && <p>{note(item.note)}</p>}
        {item.terrain ? (
          <Link to={'/adventures/mountains/' + item.slug}>
            {t('site.read')}
          </Link>
        ) : loc ? (
          <Link to={'/destinations/' + loc.slug}>{country(loc.country)} →</Link>
        ) : null}
      </div>
    </aside>
  );
}

export default function WorldMapPage() {
  const { t, i18n } = useTranslation();
  const yearName = (y) =>
    y === 'All years'
      ? t('site.years')
      : y === 'Undated'
        ? t('site.undated')
        : y;
  const lang = i18n.resolvedLanguage;
  const [newest, setNewest] = useState(true);
  const allYears = [
    'All years',
    ...(newest ? [...years].reverse() : years),
    'Undated',
  ];
  const [params] = useSearchParams();
  const drag = useRef(null);
  const [filter, setFilter] = useState(
      Object.hasOwn(colours, params.get('activity'))
        ? params.get('activity')
        : 'All',
    ),
    [year, setYear] = useState('All years'),
    [query, setQuery] = useState(''),
    [choice, setChoice] = useState(null),
    [zoom, setZoom] = useState(1),
    [center, setCenter] = useState([500, 267]),
    [globe, setGlobe] = useState(false);
  const filtered = useMemo(
    () =>
      places
        .filter(
          (a) =>
            (filter === 'All' || filter === a.kind) &&
            (year === 'All years' ||
              (year === 'Undated'
                ? !a.dates.length
                : a.dates.some((d) => d.startsWith(year)))) &&
            [
              title(a),
              a.title,
              country(a.country),
              a.country,
              a.subtitle,
              i18n.getFixedT(lang)('site.' + a.kind),
            ]
              .join(' ')
              .toLowerCase()
              .includes(query.toLowerCase().trim()),
        )
        .sort((a, b) =>
          !a.dates.length || !b.dates.length
            ? b.dates.length - a.dates.length
            : newest
              ? b.dates.at(-1).localeCompare(a.dates.at(-1))
              : a.dates[0].localeCompare(b.dates[0]),
        ),
    [filter, year, query, lang, i18n, newest],
  );
  const selected = filtered.find((e) => e.id === choice) || filtered[0];
  const visited = new Map(
    filtered
      .filter((x) => x.kind === 'Countries')
      .map((x) => [countryName(x.country), x]),
  );
  const groups = new Map();
  for (const e of filtered) {
    const k = e.xy.join();
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(e);
  }
  const nearby = selected ? groups.get(selected.xy.join()) : [];
  function reset() {
    setChoice(null);
    setZoom(1);
    setCenter([500, 267]);
  }
  function choose(e) {
    setChoice(e.id);
    if (zoom > 1) setCenter(e.xy);
  }
  function resize(z) {
    setZoom(z);
    setCenter(z === 1 ? [500, 267] : selected?.xy || [500, 267]);
  }
  const w = 1000 / zoom,
    h = 534 / zoom;
  return (
    <section className="atlas">
      <p className="totals">
        {['regions', 'climbs', 'dives', 'runs'].map((k, i) => (
          <span key={k}>
            <b>
              {atlas.filter((a) => a.kind === Object.keys(colours)[i]).length}
            </b>{' '}
            {t('site.' + k)}
          </span>
        ))}
      </p>
      <div className="mapTools mapFilters">
        {['All', ...Object.keys(colours)].map((k) => (
          <button
            key={k}
            aria-pressed={filter === k}
            onClick={() => {
              setFilter(k);
              reset();
            }}
          >
            {colours[k] && <i style={{ background: colours[k] }} />}
            {t('site.' + k)}
          </button>
        ))}
        <input
          type="search"
          aria-label={t('site.search')}
          placeholder={t('site.search')}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            reset();
          }}
        />
      </div>
      <div className="yearLine">
        <button onClick={() => setNewest(!newest)}>
          ⇅ {t(newest ? 'site.newest' : 'site.oldest')}
        </button>
        <select
          aria-label={t('site.year')}
          value={year}
          onChange={(e) => {
            setYear(e.target.value);
            reset();
          }}
        >
          {allYears.map((y) => (
            <option value={y} key={y}>
              {yearName(y)}
            </option>
          ))}
        </select>
        <input
          type="range"
          aria-label={t('site.year')}
          aria-valuetext={yearName(year)}
          min="0"
          max={allYears.length - 1}
          value={allYears.indexOf(year)}
          onChange={(e) => {
            setYear(allYears[e.target.value]);
            reset();
          }}
        />
        <button
          onClick={() => {
            setNewest(true);
            setFilter('All');
            setYear('All years');
            setQuery('');
            reset();
          }}
        >
          {t('site.reset')}
        </button>
      </div>
      <div className="mapLayout">
        <div className="mapPanel">
          <svg
            viewBox={[center[0] - w / 2, center[1] - h / 2, w, h].join(' ')}
            aria-label={t('nav.worldMap')}
            style={{
              touchAction: zoom > 1 ? 'none' : 'pan-y',
              cursor: zoom > 1 ? 'grab' : 'default',
            }}
            onPointerDown={(e) => {
              if (zoom === 1 || e.target.closest('[role="button"]')) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              drag.current = { x: e.clientX, y: e.clientY, center };
            }}
            onPointerMove={(e) => {
              if (!drag.current) return;
              const start = drag.current,
                unit = w / e.currentTarget.getBoundingClientRect().width;
              setCenter([
                Math.max(
                  0,
                  Math.min(
                    1000,
                    start.center[0] - (e.clientX - start.x) * unit,
                  ),
                ),
                Math.max(
                  0,
                  Math.min(534, start.center[1] - (e.clientY - start.y) * unit),
                ),
              ]);
            }}
            onLostPointerCapture={() => {
              drag.current = null;
            }}
          >
            <path
              d={grid}
              stroke="#304459"
              fill="none"
              strokeWidth={0.6 / zoom}
            />
            {land.map((c) => (
              <path
                key={c.id || c.properties.name}
                fill={
                  countryName(selected?.country) === c.properties.name
                    ? '#bc7751'
                    : visited.has(c.properties.name)
                      ? '#517c8e'
                      : '#263d52'
                }
                onClick={() => {
                  const hit = visited.get(c.properties.name);
                  if (hit) choose(hit);
                }}
                style={{
                  cursor: visited.has(c.properties.name)
                    ? 'pointer'
                    : undefined,
                }}
                stroke="#14283c"
                strokeWidth={0.7 / zoom}
                d={path(c)}
              />
            ))}
            {[...groups.values()].map((group) => {
              const a = group.includes(selected) ? selected : group[0];
              return (
                <g
                  key={a.xy.join()}
                  transform={'translate(' + a.xy + ') scale(' + 1 / zoom + ')'}
                  role="button"
                  tabIndex={0}
                  aria-label={
                    a.kind === 'Countries'
                      ? title(a)
                      : title(a) + ' ' + country(a.country)
                  }
                  onFocus={(e) => {
                    if (e.target.matches(':focus-visible')) choose(a);
                  }}
                  onMouseEnter={() => {
                    if (!drag.current) setChoice(a.id);
                  }}
                  onClick={() => choose(a)}
                  onKeyDown={(e) => {
                    if (['Enter', ' '].includes(e.key)) {
                      e.preventDefault();
                      choose(a);
                    }
                  }}
                >
                  <circle r="10" fill="transparent" />
                  <circle
                    r={group.length > 1 ? 7 : 5}
                    fill={colours[a.kind]}
                    stroke="#102335"
                    strokeWidth="1.4"
                  />
                </g>
              );
            })}
            {selected && (
              <circle
                pointerEvents="none"
                cx={selected.xy[0]}
                cy={selected.xy[1]}
                r={11 / zoom}
                stroke="white"
                fill="none"
                strokeWidth={2 / zoom}
              />
            )}
          </svg>
          <div className="mapTools">
            <button
              onClick={() => resize(Math.max(1, zoom / 2))}
              disabled={zoom === 1}
              aria-label={t('map.zoomOut')}
            >
              −
            </button>
            <button
              onClick={() => resize(Math.min(32, zoom * 2))}
              disabled={zoom === 32}
              aria-label={t('map.zoomIn')}
            >
              +
            </button>{' '}
            <span>
              {zoom}× · {zoom > 1 ? t('site.move') : t('site.select')}
            </span>
          </div>
        </div>
        {selected ? (
          <Preview item={selected} year={year} />
        ) : (
          <p role="status">{t('site.none')}</p>
        )}
      </div>
      {nearby.length > 1 && (
        <div className="mapTools">
          <span>{t('site.here')}</span>
          {nearby.map((a) => (
            <button
              key={a.id}
              aria-pressed={a === selected}
              onClick={() => choose(a)}
            >
              {title(a)} ·{' '}
              {a.dates.length
                ? dateLabel(
                    a.dates.find((d) => d.startsWith(year)) || a.dates[0],
                  )
                : t('site.undated')}
            </button>
          ))}
        </div>
      )}
      <p className="mapNote">{t('site.note')}</p>
      <h2>
        {t('site.journal')} · {filtered.length}
      </h2>
      <div className="logList">
        {filtered.map((a) => (
          <button
            key={a.id}
            aria-pressed={a === selected}
            onClick={() => {
              choose(a);
              document
                .querySelector('.mapLayout')
                .scrollIntoView({ block: 'center' });
            }}
          >
            <span>{title(a)}</span>
            <small>
              {a.kind === 'Countries'
                ? t('site.visits')
                : t('site.' + a.kind) + ' · ' + country(a.country)}{' '}
              ·{' '}
              {a.dates
                .filter((d) => year === 'All years' || d.startsWith(year))
                .map(dateLabel)
                .join(', ') || t('site.undated')}
            </small>
          </button>
        ))}
      </div>
      <h2>{t('site.regions')}</h2>
      <div className="countryList">
        {[...countries]
          .sort((a, b) =>
            country(a.country).localeCompare(country(b.country), lang),
          )
          .map((l) => (
            <Link key={l.slug} to={'/destinations/' + l.slug}>
              {country(l.country)}
            </Link>
          ))}
      </div>
      <button
        className="globeToggle"
        onClick={() => setGlobe(!globe)}
        aria-expanded={globe}
      >
        {t(globe ? 'site.close' : 'site.open')}
      </button>
      {globe && <WorldMap />}
    </section>
  );
}
