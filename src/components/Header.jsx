import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { Logo } from './ui/Logo';
import { Btn } from './ui/Button';
import { nav, primaryNav } from '../data/content';
import { ease } from './ui/easing';

export default function Header({ menuOpen, setMenuOpen }) {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 30);
    if (y > prev + 4 && y > 260) setHidden(true);
    else if (y < prev - 4) setHidden(false);
  });

  const links = nav.filter((n) => primaryNav.includes(n.to));

  return (
    <motion.header
      className={`site-header ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'is-menu-open' : ''}`}
      animate={{ y: hidden && !menuOpen ? '-105%' : '0%' }}
      transition={{ duration: 0.6, ease }}
    >
      <Link to="/" className="header-logo" aria-label="Mahender Khurana – home" onClick={() => setMenuOpen(false)}>
        <Logo />
      </Link>

      <nav className="main-nav" aria-label="Primary">
        {links.map((n) => (
          <NavLink key={n.to} to={n.to} className="nav-link">
            <span className="roll">
              <span>{n.label}</span>
              <span aria-hidden="true">{n.label}</span>
            </span>
          </NavLink>
        ))}
      </nav>

      <div className="header-right">
        <div className="header-cta">
          <Btn to="/contact" size="sm" onClick={() => setMenuOpen(false)}>
            Let’s Connect
          </Btn>
        </div>
        <button
          className={`burger ${menuOpen ? 'is-open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span className="burger-label roll">
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
            <span aria-hidden="true">{menuOpen ? 'Close' : 'Menu'}</span>
          </span>
          <span className="burger-lines">
            <i />
            <i />
          </span>
        </button>
      </div>

      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
    </motion.header>
  );
}
