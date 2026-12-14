import { useEffect, useId, useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { Play } from 'lucide-react';
import { SplitText, Eyebrow } from '../ui/Text';
import { Btn } from '../ui/Button';
import { Marquee } from '../ui/Motion.jsx';
import { useApp } from '../../context';
import { img, marquee, socials } from '../../data/content';
import { ease } from '../ui/easing';

export default function HeroHome() {
  const ref = useRef(null);
  const id = useId().replace(/:/g, '');
  const { ready } = useApp();

  /* scroll parallax */
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  /* mouse parallax */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const px = useTransform(sx, (v) => v * -18);
  const py = useTransform(sy, (v) => v * -14);
  const gx = useTransform(sx, (v) => v * 40);
  const gy = useTransform(sy, (v) => v * 30);
  const cx = useTransform(sx, (v) => v * 26);
  const cy = useTransform(sy, (v) => v * 20);

  useEffect(() => {
    const move = (e) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [mx, my]);

  const youtube = socials.find((s) => s.name === 'YouTube')?.url;
  const t = 0.55; // intro offset (page curtain)

  return (
    <section className="hero" ref={ref}>
      <div className="hero-bg" aria-hidden="true">
        <motion.span className="hero-glow g1" style={{ x: gx, y: gy }} />
        <span className="hero-glow g2" />
        <span className="hero-lines" />
        {Array.from({ length: 16 }).map((_, i) => (
          <i className="spark" key={i} style={{ '--i': i }} />
        ))}
      </div>

      <div className="hero-inner container">
        <motion.div className="hero-copy" style={{ y: textY, opacity: fade }}>
          <Eyebrow>Entrepreneur · Business Leader · Music Enthusiast</Eyebrow>
          <SplitText text={'Mahender\n*Khurana*'} as="h1" className="hero-title" delay={t} stagger={0.12} />
          <motion.p
            className="hero-gold"
            initial={{ opacity: 0, y: 30 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: t + 0.5, ease }}
          >
            <span className="gold-text">The vision behind Sunder Group.</span>
          </motion.p>
          <motion.p
            className="hero-desc"
            initial={{ opacity: 0, y: 30 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: t + 0.65, ease }}
          >
            A Chandigarh-based entrepreneur shaped by family legacy, a spirit of enterprise and a belief in lasting
            customer relationships.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 30 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: t + 0.8, ease }}
          >
            <Btn to="/about">Discover my story</Btn>
            <a className="play-link" href={youtube} target="_blank" rel="noreferrer">
              <span className="play-ico">
                <Play size={14} fill="currentColor" />
              </span>
              <span>Watch videos</span>
            </a>
          </motion.div>
        </motion.div>

        <motion.div className="hero-visual" style={{ y: portraitY }}>
          <motion.div
            className="hero-frame-wrap"
            initial={{ opacity: 0, y: 80, scale: 0.94 }}
            animate={ready ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 1.5, delay: t + 0.1, ease }}
          >
            <div className="hero-arch-outline" />
            <motion.div className="hero-frame" style={{ x: px, y: py }}>
              <img src={img.portrait} alt="Mahender Khurana" fetchpriority="high" />
              <div className="hero-frame-shade" />
              <div className="hero-caption">
                <small>The person behind the journey</small>
                <b>Mahender Khurana</b>
              </div>
            </motion.div>

            <motion.svg className="hero-badge" viewBox="0 0 200 200" style={{ x: cx, y: cy }} aria-hidden="true">
              <defs>
                <path id={`c${id}`} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
              </defs>
              <circle cx="100" cy="100" r="98" className="badge-bg" />
              <g className="badge-spin">
                <text>
                  <textPath href={`#c${id}`} startOffset="0" textLength="478" lengthAdjust="spacing">
                    SUNDER GROUP • EST. 1975 • CHANDIGARH • FAMILY •
                  </textPath>
                </text>
              </g>
              <circle cx="100" cy="100" r="46" className="badge-core" />
              <text x="100" y="112" textAnchor="middle" className="badge-year">
                1975
              </text>
            </motion.svg>

            <motion.div
              className="hero-chip chip-a"
              initial={{ opacity: 0, x: 40 }}
              animate={ready ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, delay: t + 1.1, ease }}
            >
              <b>170+</b>
              <span>Team members</span>
            </motion.div>
            <motion.div
              className="hero-chip chip-b"
              initial={{ opacity: 0, x: -40 }}
              animate={ready ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, delay: t + 1.25, ease }}
            >
              <b>50+</b>
              <span>Years of legacy</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <div className="hero-vertical" aria-hidden="true">
        Chandigarh · India
      </div>

      <Marquee className="hero-marquee" items={marquee} speed={50} />
    </section>
  );
}
