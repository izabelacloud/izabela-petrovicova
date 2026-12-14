import { Link } from 'react-router-dom';
import nowItems from '../data/now';
import StatDisplay from '../components/StatDisplay';
import stats from '../data/stats';
export default function Now() {
  return (
    <section className="roadmap space-y-10">
      <h1>My roadmap</h1>
      <p className="text-xl">
        My goal is to climb, ski, dive and run a marathon on every continent.
      </p>
      <StatDisplay stats={stats} />
      <div className="flex flex-wrap gap-6 underline underline-offset-4">
        <Link to="/destinations">Explore my world map</Link>
        <Link to="/adventures/mountains">Climbing history</Link>
        <Link to="/work">Career timeline</Link>
      </div>
      <div className="max-w-3xl">
        <h2>Preparing for the Himalayas</h2>
        <p>
          My training has taken me from crevasse rescue practice on Mount Baker
          to the Trois Monts route on Mont Blanc. I’ve travelled in rope teams,
          climbed steep snow and ice, and spent up to 20 hours on summit days in
          the mountains. On Aconcagua, the temperature dropped to −30°C.
        </p>
      </div>
      <ol className="max-w-3xl border-l border-stone">
        {nowItems.map((x) => (
          <li key={x.title} className="relative pl-8 pb-10">
            <span className="absolute -left-1.5 top-1.5 size-3 rounded-full bg-accent" />
            <span className="uppercase tracking-widest text-sm">{x.type}</span>
            <h3 className="text-2xl font-bold my-2">{x.title}</h3>
            <p>{x.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
