import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Banner from './components/Banner';
import './pages/Interior.css';
import Footer from './components/Footer';
import ExpeditionHome from './pages/ExpeditionHome';
import Home from './pages/Home';
import SportJourney from './pages/SportJourney';
import Adventures from './pages/Adventures';
import AdventureCategory from './pages/AdventureCategory';
import ExpeditionDetail from './pages/ExpeditionDetail';
import WorldMapPage from './pages/WorldMap';

import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      {children}
    </motion.div>
  );
}

const routes = [
  { path: '/profile', element: Home },

  { path: '/adventures', element: Adventures },
  { path: '/adventures/:category', element: AdventureCategory },
  { path: '/adventures/:category/:slug', element: ExpeditionDetail },
  { path: '/destinations', element: WorldMapPage },
  { path: '/destinations/:slug', element: WorldMapPage },
  { path: '/contact', element: Contact },
];

export default function App() {
  const location = useLocation();

  useEffect(() => {
    if (
      location.pathname === '/' &&
      location.hash === '#expeditions' &&
      new URLSearchParams(location.search).has('climb')
    )
      return;
    if (
      location.pathname.startsWith('/adventures/') &&
      location.search.includes('entry=')
    )
      return;
    const target = document.getElementById(location.hash.slice(1));
    if (target && location.pathname === '/')
      target.scrollIntoView({
        behavior: location.hash === '#expeditions' ? 'smooth' : 'instant',
      });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname, location.hash, location.search]);

  if (location.pathname === '/') return <ExpeditionHome />;
  const sport = location.pathname.match(
    /^\/adventures\/(diving|skiing|running)\/?$/,
  )?.[1];
  if (sport)
    return (
      <>
        <SportJourney key={location.pathname + location.search} sport={sport} />
        <Footer />
      </>
    );
  if (location.pathname.startsWith('/destinations'))
    return (
      <>
        <WorldMapPage key={location.pathname + location.search} />
        <Footer />
      </>
    );

  return (
    <div className="interior">
      <Banner />
      <main className="paper">
        <>
          <Routes location={location} key={location.pathname}>
            {routes.map(({ path, element: Element }) => (
              <Route
                key={path}
                path={path}
                element={
                  <PageTransition>
                    <Element />
                  </PageTransition>
                }
              />
            ))}
            <Route
              path="*"
              element={
                <PageTransition>
                  <NotFound />
                </PageTransition>
              }
            />
          </Routes>
        </>
      </main>
      <Footer />
    </div>
  );
}
