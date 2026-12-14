import ClimbJourney from '../components/ClimbJourney';
import Contact from './Contact';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import portrait from '../assets/ip2.jpg';
import dawn from '../assets/expeditions/dawn.jpg';
import ice from '../assets/expeditions/ice.jpg';
import night from '../assets/expeditions/night.jpg';
import './ExpeditionHome.css';

const scenes = [
  { image: dawn, label: 'Sunrise above the clouds' },
  { image: ice, label: 'Snowy ridges' },
  { image: night, label: 'Stars over the mountains' },
];
const stories = {
  'mount-kosciuszko':
    'After the glaciers of the Alps, I was looking forward to walking up Australia’s highest mountain on a trail. The wind had other plans. Of all the things I remember about the summit, the sharp, cold gusts come first.',
  'mont-blanc-via-trois-monts':
    'Two days after climbing the Breithorn, my first 4,000-metre peak in the Alps, I set out for the summit of Mont Blanc via the Trois Monts route. We moved in two rope teams of three. There were crevasses to cross and a wall so steep I was on all fours. By the end of that 16-hour day, I’d used just about everything I’d practised on the glaciers in Washington.',
  'mt-shasta':
    'I knew the lower slopes from two trips that ended short of the summit. This time I was alone. I climbed through the night and into the next day with an ice axe and crampons. It took 16 hours on the mountain and three years from my first attempt.',
  aconcagua:
    'Twelve of us started the expedition in December. By the time I stood on the summit on the second day of the new year, there were three of us. The temperature had dropped to −30°C. I’d spent months preparing on Shasta, Whitney and Rainier, and here I was, higher than I’d ever been.',
  'kala-patthar':
    'On 18 April I reached Everest Base Camp. The next morning I was climbing again before sunrise, this time up Kala Patthar. That extra morning gave me the view I’d come all that way for, the first light catching the summit of Everest.',
  'mt-kilimanjaro':
    'Kilimanjaro was my first multi-day expedition above 5,000 metres. We spent six days gaining altitude. The last stretch took us up steep, loose scree in the dark, over the crater rim and on to Uhuru Peak in time to see the sun come up.',
};
export default function ExpeditionHome() {
  const [scene, setScene] = useState(0);
  const [open, setOpen] = useState(false);
  return (
    <div className="expeditionHome" lang="en">
      <main>
        <section id="home">
          <div className="landscape" aria-hidden="true">
            {scenes.map(({ image }, i) => (
              <img
                key={image}
                className={scene === i ? 'active' : ''}
                src={image}
                alt=""
                fetchPriority={i === 0 ? 'high' : 'low'}
              />
            ))}
          </div>
          <header
            className={open ? 'open' : ''}
            onKeyDown={(event) => {
              if (event.key === 'Escape') setOpen(false);
            }}
            onClick={(event) => {
              if (event.target.closest('a')) setOpen(false);
            }}
          >
            <a href="#/#home" aria-label="Izabela Petrovicova home">
              <svg
                className="mark"
                viewBox="0 0 90 50"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.3"
                strokeLinejoin="round"
              >
                <circle cx="62" cy="12" r="7" fill="var(--sun)" stroke="none" />
                <path d="M2 43 23 17 30 25 45 4 73 43H2Zm15 0 13-18m5 18 10-18 5 8 4-5M66 33l6-8 15 18H73" />
              </svg>
            </a>
            <nav id="nav">
              <a href="#/#expeditions">Expeditions</a>
              <a href="#/#about">About me</a>
              <Link to="/now">Roadmap</Link>
              <Link to="/destinations">World map</Link>
              <Link to="/work">Résumé</Link>
            </nav>
            <a className="contact" href="#/#contact">
              Send a message
            </a>
            <button
              className="menu"
              aria-controls="nav"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              <span></span>
              <span></span>
            </button>
          </header>
          <div className="intro">
            <div className="label">
              Mountaineer <i></i> Runner <i></i> Divemaster
            </div>
            <h1>
              Izabela
              <br />
              Petrovicova<span>.</span>
            </h1>
            <p>
              My goal is to climb, ski, dive and run a marathon on every
              continent.
            </p>
            <a className="cta" href="#/#expeditions">
              Explore expeditions
            </a>
          </div>
          <div className="base">
            <a href="#/#expeditions" className="scroll">
              <svg
                viewBox="0 0 20 32"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <rect x="1" y="1" width="18" height="30" rx="9" />
                <path d="M10 7v6" />
              </svg>
              Scroll to explore
            </a>
            <div
              className="scenes"
              role="group"
              aria-label="Choose a landscape"
            >
              {scenes.map(({ image, label }, i) => (
                <button
                  key={image}
                  aria-label={label}
                  aria-pressed={scene === i}
                  onClick={() => setScene(i)}
                >
                  <img alt="" src={image} />
                </button>
              ))}
            </div>
          </div>
        </section>
        <section id="expeditions" className="pad">
          <div className="label">From my climbing log</div>
          <h2>Expeditions</h2>
          <ClimbJourney stories={stories} />
          <div className="archive">
            <Link to="/adventures/mountains">Climbing archive &amp; map</Link>
            <Link to="/adventures">All adventures</Link>
            <Link to="/destinations">World map</Link>
            <Link to="/now">Roadmap</Link>
          </div>
        </section>
        <section id="about" className="pad">
          <img
            loading="lazy"
            src={portrait}
            alt="Izabela Petrovicova outdoors"
          />
          <div>
            <div className="label">About me</div>
            <h2>Hi, I’m Izabela.</h2>
            <p>
              I’ve never felt more alive, more present or more at peace than I
              do in the mountains. On a steep slope, my whole world gets small
              enough to fit into one breath and the next step.
            </p>
            <p>
              That quiet has carried me through some of the hardest chapters of
              my life. I’ve gone further than I once imagined possible. If one
              of my stories gets you out the door, even for a walk on a trail
              close to home, I’d love that.
            </p>
            <p>
              I’m from Slovakia, and these days I call Melbourne home. I’ve
              watched the sun rise from Kilimanjaro and spent New Year’s on
              Aconcagua. The mountain I keep coming back to in conversation is
              one in California that took me three tries.
            </p>
            <p>
              On my first trip up Mount Shasta, I turned around below Helen
              Lake. A year later, I came home with more avalanche rescue
              practice and still no summit. In May 2025, I went back on my own.
              Sixteen hours of climbing, through the night and into daylight,
              finally took me to the top.
            </p>
            <p>
              There’s a reason I keep the turnaround days in my climbing log.
              They’re half the story.
            </p>
          </div>
        </section>
        <section id="beyond" className="pad">
          <div className="label">Life between climbs</div>
          <h2>Beyond the peaks</h2>
          <div className="columns">
            <article>
              <h3>On the road</h3>
              <p>
                My 2026 running season took me along 44.6 km of the Great Ocean
                Road, through Sydney and back home to Melbourne. I finished the
                Melbourne Marathon in 5:19:56, four seconds under 5:20 and a
                personal best. I also ran several half marathons and finished my
                first sprint triathlon that year.
              </p>
              <a href="https://www.strava.com/athletes/54313501">
                Follow on Strava
              </a>
            </article>
            <article>
              <h3>On skis & underwater</h3>
              <p>
                When I’m planning a trip, I look for three things. What can I
                climb? Where can I ski? And what’s under the water? As a PADI
                Divemaster, I give the last question just as much thought as the
                first two.
              </p>
              <a href="https://www.instagram.com/izabela_lowonair/">
                Follow on Instagram
              </a>
            </article>
            <article>
              <h3>In technology</h3>
              <p>
                I’m a Technical Architecture Director at Salesforce. After more
                than 16 years working across Europe, North America and Asia
                Pacific, I now help organisations plan how to use their data and
                bring AI into everyday work.
              </p>
              <a href="https://www.linkedin.com/in/izabela-petrovicova-320b1620/">
                Connect on LinkedIn
              </a>
              <Link to="/work">View my résumé</Link>
            </article>
          </div>
        </section>
      </main>
      <footer className="pad" id="contact">
        <div className="label">Contact</div>
        <h2>Send a message</h2>
        <p>Have a question about a climb or an idea for a project together?</p>
        <Contact embedded />
        <div className="archive">
          <Link to="/work">Résumé</Link>
          <Link to="/now">Roadmap</Link>
          <Link to="/destinations">World map</Link>
          <Link to="/profile">Full profile &amp; languages</Link>
        </div>
        <div className="foot">
          <span>© Izabela Petrovicova</span>
          <a href="https://www.youtube.com/@izabelapetrovicova436">YouTube</a>
          <a href="#/#home">Back to top</a>
        </div>
      </footer>
    </div>
  );
}
