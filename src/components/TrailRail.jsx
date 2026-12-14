export default function TrailRail({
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
        />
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
