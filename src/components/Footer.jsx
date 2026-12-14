import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowUp, ArrowUpRight, Facebook, Instagram, Linkedin, MapPin, Youtube } from 'lucide-react';
import { Logo } from './ui/Logo';
import { Btn } from './ui/Button';
import { Magnetic, Marquee, Reveal } from './ui/Motion.jsx';
import { SplitText } from './ui/Text';
import { nav, socials, ventures, site } from '../data/content';
import { useApp } from '../context';

const icons = { Instagram, Facebook, LinkedIn: Linkedin, YouTube: Youtube };
const iconFor = (n) => icons[n] || ArrowUpRight;

export default function Footer() {
  const { lenis } = useApp();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const wordY = useTransform(scrollYProgress, [0, 1], ['38%', '0%']);
  const wordO = useTransform(scrollYProgress, [0.2, 0.9], [0.15, 1]);

  const toTop = () => (lenis ? lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: 'smooth' }));

  return (
    <footer className="footer" ref={ref}>
      <div className="footer-glow" aria-hidden="true" />

      <div className="footer-cta container">
        <div>
          <Reveal className="eyebrow" y={16}>
            <i />
            <span>Let’s talk</span>
          </Reveal>
          <SplitText text={'Legacy is built\n*one promise* at a time.'} className="footer-title" />
        </div>
        <Reveal delay={0.2} className="footer-cta-btn">
          <Btn to="/contact" size="lg" className="btn-round">
            Get in touch
          </Btn>
        </Reveal>
      </div>

      <Marquee
        className="footer-marquee"
        speed={55}
        outline
        items={['Craftsmanship', 'Trust', 'Family', 'Legacy', 'Purity', 'Relationships']}
      />

      <div className="footer-grid container">
        <div className="footer-brand">
          <Link to="/" aria-label="Home">
            <Logo size="lg" />
          </Link>
          <p>
            A Chandigarh-based entrepreneur shaped by family legacy, a spirit of enterprise and a belief in lasting
            customer relationships.
          </p>
          <div className="footer-socials">
            {socials.map((s) => {
              const I = iconFor(s.name);
              return (
                <Magnetic key={s.name} strength={0.4}>
                  <a href={s.url} target="_blank" rel="noreferrer" aria-label={s.name} className="social-dot">
                    <I size={19} />
                  </a>
                </Magnetic>
              );
            })}
          </div>
        </div>

        <div className="footer-col">
          <h4>Explore</h4>
          <ul>
            {nav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="footer-link">
                  <span>{n.label}</span>
                  <ArrowUpRight size={16} />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Sunder Group</h4>
          <ul>
            {ventures.map((v) => (
              <li key={v.name}>
                <Link to="/sunder-group" className="footer-link">
                  <span>{v.name}</span>
                  <ArrowUpRight size={16} />
                </Link>
              </li>
            ))}
            <li>
              <a href={site.website} target="_blank" rel="noreferrer" className="footer-link is-gold">
                <span>sunderjewellers.com</span>
                <ArrowUpRight size={16} />
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Based in</h4>
          <p className="footer-loc">
            <MapPin size={18} /> {site.location}
          </p>
          <h4 className="mt">Follow</h4>
          <ul>
            {socials.map((s) => (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noreferrer" className="footer-link">
                  <span>{s.name}</span>
                  <ArrowUpRight size={16} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <motion.div className="footer-giant" style={{ y: wordY, opacity: wordO }} aria-hidden="true">
        KHURANA
      </motion.div>

      <div className="footer-bottom container">
        <span>© {new Date().getFullYear()} Mahender Khurana. All rights reserved.</span>
        <span className="fb-mid">Crafted with intention · {site.location}</span>
        <button className="to-top" onClick={toTop} aria-label="Back to top">
          <span>Back to top</span>
          <i>
            <ArrowUp size={18} />
          </i>
        </button>
      </div>
    </footer>
  );
}
