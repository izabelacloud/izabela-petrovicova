import { geoOrthographic, geoPath, geoGraticule10 } from 'd3-geo';
import { feature } from 'topojson-client';
import topology from 'world-atlas/countries-110m.json';
const land = feature(topology, topology.objects.countries);
const lines = geoGraticule10();
export default function Locator({ coordinates: [x, y] }) {
  const project = geoOrthographic()
    .translate([100, 100])
    .scale(96)
    .rotate([-x, -y]);
  const path = geoPath(project);
  return (
    <svg className="locator" viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="96" fill="#071f34af" stroke="#fff8" />
      <path
        d={path(land)}
        fill="#c1dfefae"
        stroke="#183850"
        strokeWidth=".45"
      />
      <path d={path(lines)} fill="none" stroke="#fff5" strokeWidth=".35" />
      <circle cx="100" cy="100" r="11" fill="#ffae704d" stroke="white" />
      <circle cx="100" cy="100" r="5" fill="#ffae70" stroke="#162737" />
    </svg>
  );
}
