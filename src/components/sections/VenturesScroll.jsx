import { useLayoutEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Eyebrow, SplitText } from '../ui/Text';
import { Reveal } from '../ui/Motion.jsx';
import { useMedia } from '../../hooks/useMedia';
import { ventures } from '../../data/content';

function VentureCard({ v, i }) {
  const Wrapper = v.url ? 'a' : 'div';
  const props = v.url ? { href: v.url, target: '_blank', rel: 'noreferrer' } : {};
  return (
    <Wrapper className="venture-card" {...props} data-cursor={v.url ? 'link' : undefined}>
      <img src={v.image} alt="" loading="lazy" />
      <span className="vc-shade" />
      <span className="vc-num">0{i + 1}</span>
      <span className="vc-year">{v.year}</span>
      <div className="vc-body">
        <small>Sunder Group</small>
        <h3>{v.name}</h3>
        <p>{v.desc}</p>
        {v.url && (
          <span className="vc-link">
            Explore <ArrowUpRight size={16} />
          </span>
        )}
      </div>
    </Wrapper>
  );
}

function Head() {
  return (
    <div className="vs-head">
      <Eyebrow>The family enterprise</Eyebrow>
      <SplitText text={'A group with\n*many chapters.*'} className="h2" />
      <Reveal as="p" delay={0.2}>
        From embroidery to retail to jewellery – four chapters, one family legacy built on trust.
      </Reveal>
      <Link to="/sunder-group" className="text-link">
        <span>Explore Sunder Group</span>
        <ArrowUpRight size={18} />
      </Link>
    </div>
  );
}

/** Vertical scroll drives a horizontal gallery (desktop). Swipe carousel on mobile. */
export default function VenturesScroll() {
  const desktop = useMedia('(min-width: 960px)');
  return desktop ? <Horizontal /> : <Snap />;
}

function Horizontal() {
  const ref = useRef(null);
  const track = useRef(null);
  const dist = useRef(0);
  const [h, setH] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      dist.current = Math.max(0, track.current.scrollWidth - window.innerWidth);
      setH(dist.current);
    };
    measure();
    window.addEventListener('resize', measure);
    const t = setTimeout(measure, 600);
    return () => {
      window.removeEventListener('resize', measure);
      clearTimeout(t);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, (v) => -v * dist.current);

  return (
    <section className="vs-section is-horizontal" ref={ref} style={{ height: `calc(100vh + ${h}px)` }}>
      <div className="vs-sticky">
        <motion.div className="vs-track" ref={track} style={{ x }}>
          <Head />
          {ventures.map((v, i) => (
            <VentureCard key={v.name} v={v} i={i} />
          ))}
          <div className="vs-end" />
        </motion.div>
        <div className="vs-progress">
          <motion.i style={{ scaleX: scrollYProgress }} />
        </div>
      </div>
    </section>
  );
}

function Snap() {
  return (
    <section className="vs-section is-snap">
      <div className="container">
        <Head />
      </div>
      <div className="vs-snap">
        {ventures.map((v, i) => (
          <VentureCard key={v.name} v={v} i={i} />
        ))}
      </div>
    </section>
  );
}
