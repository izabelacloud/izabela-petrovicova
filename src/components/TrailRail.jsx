export default function TrailRail({
  sport = 'climbing',
  count,
  index,
  pick,
  start,
  end,
  label,
  value,
}) {
  const last = count - 1;
  const nodes = Array.from({ length: count }, (e, i) => [
    32 + 17 * Math.sin(i * 1.32) + 7 * Math.cos(i * 2.7),
    12 + (i / last) * 476,
  ]);
  const trail = nodes.map((pair) => pair.join(',')).join(' ');
  const position = nodes[index];
  return (
    <div className="trailRail">
      <span>{start}</span>
      <div>
        <svg viewBox="0 0 66 500" preserveAspectRatio="none" aria-hidden="true">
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
        >
          <TrailMark sport={sport} />
        </span>
        <input
          type="range"
          min="0"
          max={last}
          step="1"
          value={index}
          aria-label={label}
          aria-orientation="vertical"
          aria-valuetext={value}
          onChange={(e) => pick(+e.target.value)}
        />
      </div>
      <span>{end}</span>
    </div>
  );
}
function TrailMark({ sport }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {sport === 'climbing' && (
        <g fill="currentColor" stroke="none">
          <path
            transform="rotate(-13 9 12)"
            d="M5 14C5 11 2 3 8 2s6 7 5 12ZM5 16h8v3q-4 4-8 0Z"
          />
          <path
            transform="rotate(13 23 20)"
            d="M19 22c-1-5-1-13 5-12s3 9 3 12ZM19 24h8v3q-4 4-8 0Z"
          />
        </g>
      )}
      {sport === 'diving' && (
        <g>
          {[0, 1].map((i) => (
            <g
              key={i}
              transform={i ? 'translate(32 3) scale(-1 1)' : 'translate(0 -2)'}
            >
              <rect x="9" y="6" width="5" height="9" rx="2.5" />
              <path d="m9 12-6 13 10 2 1-15M10 16l-2 7" />
            </g>
          ))}
        </g>
      )}
      {sport === 'skiing' && (
        <>
          <circle cx="21" cy="6" r="2.5" fill="currentColor" />
          <path d="m6 9 9 2 4-1-7 6 6 3-4 5m3-12 4 4 6-2M3 16l11-5m-10 8 19-4M3 22l21 5q3 .5 5-2M4 26l16 3" />
        </>
      )}
      {sport === 'running' && (
        <>
          <circle cx="20" cy="5" r="2.4" fill="currentColor" />
          <path
            d="m7 14 5-5 6 2-5 8 7 2 3 8M3 24l6 1 4-6m5-8 4 5 6-4"
            strokeWidth="3"
          />
        </>
      )}
    </svg>
  );
}
