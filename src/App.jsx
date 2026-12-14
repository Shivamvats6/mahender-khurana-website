import { useEffect, useRef, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import { AppContext } from './context';
import Header from './components/Header';
import Footer from './components/Footer';
import MenuOverlay from './components/MenuOverlay';
import Preloader from './components/Preloader';
import Cursor from './components/Cursor';
import Page from './components/Page';
import Home from './pages/Home';
import About from './pages/About';
import Journey from './pages/Journey';
import SunderGroup from './pages/SunderGroup';
import Leadership from './pages/Leadership';
import Media from './pages/Media';
import Music from './pages/Music';
import Awards from './pages/Awards';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

const seen = () => {
  try {
    return sessionStorage.getItem('mk-intro') === '1';
  } catch {
    return false;
  }
};

export default function App() {
  const location = useLocation();
  const [ready, setReady] = useState(seen);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lenis, setLenis] = useState(null);
  const lenisRef = useRef(null);

  /* smooth scrolling */
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const l = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenisRef.current = l;
    setLenis(l);
    let raf;
    const loop = (t) => {
      l.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      l.destroy();
    };
  }, []);

  /* lock scrolling while the intro or the menu is showing */
  const locked = !ready || menuOpen;
  useEffect(() => {
    document.body.style.overflow = locked ? 'hidden' : '';
    const l = lenisRef.current;
    if (l) (locked ? l.stop() : l.start());
  }, [locked, lenis]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const finishIntro = () => {
    try {
      sessionStorage.setItem('mk-intro', '1');
    } catch {
      /* ignore */
    }
    setReady(true);
  };

  const toTop = () => {
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  };

  const page = (el) => <Page>{el}</Page>;

  return (
    <AppContext.Provider value={{ ready, lenis }}>
      <AnimatePresence>{!ready && <Preloader onDone={finishIntro} />}</AnimatePresence>
      <Cursor />
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />

      <main id="main">
        <AnimatePresence mode="wait" onExitComplete={toTop}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={page(<Home />)} />
            <Route path="/about" element={page(<About />)} />
            <Route path="/journey" element={page(<Journey />)} />
            <Route path="/sunder-group" element={page(<SunderGroup />)} />
            <Route path="/leadership" element={page(<Leadership />)} />
            <Route path="/media" element={page(<Media />)} />
            <Route path="/music" element={page(<Music />)} />
            <Route path="/awards" element={page(<Awards />)} />
            <Route path="/contact" element={page(<Contact />)} />
            <Route path="*" element={page(<NotFound />)} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
    </AppContext.Provider>
  );
}
