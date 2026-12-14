import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Eyebrow, SplitText } from '../ui/Text';
import { timeline } from '../../data/content';

const themes = ['t-dark', 't-maroon', 't-ivory', 't-gold'];

/**
 * Sticky stacking cards – each new milestone slides up and covers the last,
 * which gently scales back as it goes.
 */
export default function StackCards() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const n = timeline.length;

  return (
    <section className="stack-section" ref={ref} style={{ '--n': n }}>
      <div className="stack-head container">
        <Eyebrow>A journey through time</Eyebrow>
        <SplitText text={'Milestones that\n*shaped the story*'} className="h2" />
      </div>

      {timeline.map((t, i) => (
        <StackCard key={t.year} item={t} i={i} n={n} progress={scrollYProgress} />
      ))}
    </section>
  );
}

function StackCard({ item, i, n, progress }) {
  const target = 1 - (n - 1 - i) * 0.05;
  const scale = useTransform(progress, [i / n, 1], [1, target]);
  const dim = useTransform(progress, [i / n, 1], [0, 0.55 * ((n - 1 - i) / Math.max(1, n - 1)) + (i < n - 1 ? 0.1 : 0)]);

  return (
    <div className="stack-item" style={{ '--i': i }}>
      <motion.article className={`stack-card ${themes[i % themes.length]}`} style={{ scale }}>
        <div className="sc-copy">
          <div className="sc-top">
            <span className="sc-num">0{i + 1}</span>
            <span className="sc-tag">{item.tag}</span>
          </div>
          <div className="sc-year">{item.year}</div>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </div>
        <div className="sc-media">
          <img src={item.image} alt="" loading="lazy" />
          <span className="sc-media-shade" />
        </div>
        <motion.span className="sc-dim" style={{ opacity: dim }} />
      </motion.article>
    </div>
  );
}
