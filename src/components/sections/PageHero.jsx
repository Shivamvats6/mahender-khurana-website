import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Eyebrow, SplitText } from '../ui/Text';
import { Reveal } from '../ui/Motion.jsx';
import { useApp } from '../../context';
import { ease } from '../ui/easing';

/**
 * Hero for inner pages: giant outlined background word, big headline,
 * optional arch image on the right.
 */
export default function PageHero({ kicker, title, desc, word, image, imageAlt = '', crumb, position = 'center' }) {
  const ref = useRef(null);
  const { ready } = useApp();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const wordX = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section className={`page-hero ${image ? 'has-image' : ''}`} ref={ref}>
      <div className="ph-bg" aria-hidden="true">
        <span className="hero-glow g1" />
        <span className="hero-lines" />
      </div>
      {word && (
        <motion.div className="ph-word" style={{ x: wordX }} aria-hidden="true">
          {word}
        </motion.div>
      )}
      <div className="container ph-inner">
        <motion.div className="ph-copy" style={{ y: textY, opacity: fade }}>
          <Reveal className="crumb" y={14}>
            <Link to="/">Home</Link>
            <span>/</span>
            <b>{crumb || kicker}</b>
          </Reveal>
          <Eyebrow>{kicker}</Eyebrow>
          <SplitText text={title} as="h1" className="ph-title" delay={0.55} stagger={0.1} />
          {desc && (
            <motion.p
              className="ph-desc"
              initial={{ opacity: 0, y: 30 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 1, ease }}
            >
              {desc}
            </motion.p>
          )}
        </motion.div>

        {image && (
          <motion.div
            className="ph-visual"
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            animate={ready ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 1.4, delay: 0.7, ease }}
          >
            <div className="ph-arch-outline" />
            <motion.div className="ph-arch" style={{ y: imgY }}>
              <img src={image} alt={imageAlt} style={{ objectPosition: position }} />
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
