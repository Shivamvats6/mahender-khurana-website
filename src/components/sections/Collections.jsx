import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SectionHead } from '../ui/Text';
import { Reveal } from '../ui/Motion.jsx';
import { collections } from '../../data/content';
import { ease } from '../ui/easing';

/** Hover a row and a preview image follows the cursor (desktop). Thumbnails on mobile. */
export default function Collections({ light = false }) {
  const box = useRef(null);
  const [active, setActive] = useState(0);
  const [on, setOn] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 140, damping: 20 });
  const sy = useSpring(y, { stiffness: 140, damping: 20 });

  const move = (e) => {
    const r = box.current.getBoundingClientRect();
    x.set(e.clientX - r.left + 40);
    y.set(e.clientY - r.top - 150);
  };

  return (
    <section className={`section collections ${light ? 'theme-light' : ''}`}>
      <div className="container">
        <SectionHead
          kicker="Designs for every generation"
          title={'Jewellery that fits\n*every story.*'}
          desc="Sunder Jewellers has consistently expanded its collections – combining traditional craftsmanship with modern aesthetics, so customers across generations find designs that suit their evolving tastes."
          light={light}
        />

        <div
          className="col-list"
          ref={box}
          onMouseMove={move}
          onMouseEnter={() => setOn(true)}
          onMouseLeave={() => setOn(false)}
        >
          {collections.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.06} y={30}>
              <div className={`col-row ${active === i && on ? 'is-active' : ''}`} onMouseEnter={() => setActive(i)}>
                <span className="col-n">0{i + 1}</span>
                <h3 className="col-name">{c.name}</h3>
                <p className="col-desc">{c.desc}</p>
                <img className="col-thumb" src={c.image} alt="" loading="lazy" />
                <span className="col-arrow">
                  <ArrowUpRight size={26} />
                </span>
              </div>
            </Reveal>
          ))}

          <motion.div className="col-preview" style={{ x: sx, y: sy }} animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 0.8 }} transition={{ duration: 0.4, ease }}>
            <AnimatePresence mode="popLayout">
              <motion.img
                key={active}
                src={collections[active].image}
                alt=""
                initial={{ opacity: 0, scale: 1.15 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease }}
              />
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
