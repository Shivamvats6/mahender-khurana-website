import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { LogoMark } from './ui/Logo';
import { easeInOut } from './ui/easing';

/** Intro screen – crest draws in, counter runs to 100, curtain lifts */
export default function Preloader({ onDone }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    let raf;
    let t0;
    const dur = 2100;
    const tick = (t) => {
      if (!t0) t0 = t;
      const p = Math.min(1, (t - t0) / dur);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(onDone, 350);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <motion.div
      className="preloader"
      exit={{ y: '-100%', transition: { duration: 1.1, ease: easeInOut } }}
    >
      <div className="pre-center">
        <motion.div
          initial={{ scale: 0.7, opacity: 0, rotate: -40 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <LogoMark size={132} />
        </motion.div>
        <div className="pre-name">
          {'MAHENDER KHURANA'.split('').map((c, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.045, duration: 0.7 }}
            >
              {c === ' ' ? ' ' : c}
            </motion.span>
          ))}
        </div>
        <motion.small initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 1 }}>
          A family legacy · Est. 1975
        </motion.small>
      </div>
      <div className="pre-bottom">
        <div className="pre-bar">
          <i style={{ transform: `scaleX(${n / 100})` }} />
        </div>
        <span className="pre-count">{String(n).padStart(3, '0')}</span>
      </div>
    </motion.div>
  );
}
