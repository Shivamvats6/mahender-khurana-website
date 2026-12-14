import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ease } from './easing';
import { useApp } from '../../context';
import { Reveal } from './Motion.jsx';

/**
 * Masked word-by-word headline reveal.
 *  - use "\n" for a line break
 *  - wrap words in *stars* for gold italic emphasis   e.g. "Tradition with\n*a modern outlook.*"
 */
export function SplitText({ text, as: Tag = 'h2', className = '', delay = 0, stagger = 0.07 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const { ready } = useApp();
  const show = inView && ready;
  let idx = 0;
  return (
    <Tag ref={ref} className={`split ${className}`} aria-label={text.replace(/\*/g, '').replace(/\n/g, ' ')}>
      {text.split('\n').map((line, li) => (
        <span className="split-line" key={li} aria-hidden="true">
          {line
            .split(/(\*[^*]+\*)/)
            .filter(Boolean)
            .flatMap((seg) => {
              const em = seg.startsWith('*');
              return (em ? seg.slice(1, -1) : seg)
                .split(' ')
                .filter(Boolean)
                .map((w) => ({ w, em }));
            })
            .map(({ w, em }, i) => (
              <span className="split-word" key={i}>
                <motion.span
                  className={em ? 'em' : ''}
                  initial={{ y: '115%', rotate: 5 }}
                  animate={show ? { y: '0%', rotate: 0 } : {}}
                  transition={{ duration: 1.05, delay: delay + idx++ * stagger, ease }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
        </span>
      ))}
    </Tag>
  );
}

/** Big paragraph whose words light up as you scroll. *word* = gold */
export function WordScroll({ text, className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.82', 'end 0.55'] });
  const words = text.split(' ');
  let inEm = false;
  const tokens = words.map((w) => {
    if (w.startsWith('*')) inEm = true;
    const em = inEm;
    if (w.endsWith('*')) inEm = false;
    return { w: w.replace(/\*/g, ''), em };
  });
  return (
    <p ref={ref} className={`word-scroll ${className}`}>
      {tokens.map(({ w, em }, i) => (
        <Word key={i} p={scrollYProgress} range={[i / tokens.length, (i + 1) / tokens.length]} em={em}>
          {w}
        </Word>
      ))}
    </p>
  );
}
function Word({ children, p, range, em }) {
  const o = useTransform(p, range, [0.14, 1]);
  return (
    <span className="ws-word">
      <motion.span className={em ? 'em' : ''} style={{ opacity: o }}>
        {children}
      </motion.span>{' '}
    </span>
  );
}

export function Eyebrow({ children, light = false, center = false }) {
  return (
    <Reveal className={`eyebrow ${light ? 'on-light' : ''} ${center ? 'is-center' : ''}`} y={16}>
      <i />
      <span>{children}</span>
    </Reveal>
  );
}

export function SectionHead({ kicker, title, desc, link, to, light = false, center = false }) {
  return (
    <div className={`section-head ${center ? 'is-center' : ''}`}>
      <div className="section-head-main">
        <Eyebrow light={light} center={center}>
          {kicker}
        </Eyebrow>
        <SplitText text={title} className="h2" />
        {desc && (
          <Reveal as="p" className="section-desc" delay={0.15}>
            {desc}
          </Reveal>
        )}
      </div>
      {link && to && (
        <Reveal delay={0.2}>
          <Link to={to} className="text-link">
            <span>{link}</span>
            <ArrowUpRight size={18} />
          </Link>
        </Reveal>
      )}
    </div>
  );
}
