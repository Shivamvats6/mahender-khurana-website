import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { nav, socials, site } from '../data/content';
import { easeInOut, ease } from './ui/easing';

const origin = 'calc(100% - 64px) 54px';

export default function MenuOverlay({ open, onClose }) {
  const { pathname } = useLocation();
  const [hover, setHover] = useState(null);
  const preview = nav.find((n) => n.to === hover) || nav.find((n) => n.to === pathname) || nav[0];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="menu-overlay"
          data-lenis-prevent
          initial={{ clipPath: `circle(0px at ${origin})` }}
          animate={{ clipPath: `circle(2600px at ${origin})` }}
          exit={{ clipPath: `circle(0px at ${origin})`, transition: { duration: 0.8, ease: easeInOut } }}
          transition={{ duration: 1.05, ease: easeInOut }}
        >
          <div className="menu-bg-word" aria-hidden="true">
            MENU
          </div>
          <div className="menu-inner">
            <ul className="menu-list" onMouseLeave={() => setHover(null)}>
              {nav.map((n, i) => (
                <li key={n.to} className={hover && hover !== n.to ? 'is-dim' : ''}>
                  <motion.div
                    initial={{ y: 70, opacity: 0 }}
                    animate={{ y: 0, opacity: 1, transition: { delay: 0.35 + i * 0.055, duration: 0.9, ease } }}
                    exit={{ opacity: 0, transition: { duration: 0.2 } }}
                  >
                    <Link
                      to={n.to}
                      className={`menu-link ${pathname === n.to ? 'is-active' : ''}`}
                      onClick={onClose}
                      onMouseEnter={() => setHover(n.to)}
                      onFocus={() => setHover(n.to)}
                    >
                      <em>{String(i + 1).padStart(2, '0')}</em>
                      <span className="menu-link-text">{n.label}</span>
                      <ArrowUpRight className="menu-arrow" />
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>

            <div className="menu-side">
              <div className="menu-preview">
                <AnimatePresence mode="popLayout">
                  <motion.img
                    key={preview.image + preview.to}
                    src={preview.image}
                    alt=""
                    initial={{ opacity: 0, scale: 1.12 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease }}
                  />
                </AnimatePresence>
                <div className="menu-preview-label">
                  <small>Now viewing</small>
                  <b>{preview.label}</b>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            className="menu-foot"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.8, duration: 0.8, ease } }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
          >
            <span className="menu-loc">
              <MapPin size={15} /> {site.location}
            </span>
            <div className="menu-socials">
              {socials.map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noreferrer">
                  {s.name}
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
