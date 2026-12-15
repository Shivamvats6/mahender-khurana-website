import { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Quote, Music2, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Eyebrow, SectionHead, SplitText } from '../ui/Text';
import { Marquee, Parallax, Reveal } from '../ui/Effects';
import { Btn } from '../ui/Button';
import { img, market, media, people, socials, values } from '../../data/content';

/* ------------------------------------------------------------ Values */
function Spot({ children, className = '', ...rest }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <div className={`spot ${className}`} onMouseMove={onMove} {...rest}>
      {children}
    </div>
  );
}

export function Values({ light = false }) {
  return (
    <section className={`section values ${light ? 'theme-light' : ''}`}>
      <div className="container">
        <SectionHead
          kicker="What guides the work"
          title={'Principles that\n*shape the journey.*'}
          light={light}
        />
        <div className="values-grid">
          {values.map((v, i) => (
            <Reveal key={v.n} delay={i * 0.08}>
              <Spot className="value-card">
                <span className="value-n">{v.n}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
                <i className="value-line" />
              </Spot>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Quote */
/** Founder cut-out that "pops" out of the arch, with mouse-driven 3D tilt */
function Pop3D() {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 90, damping: 16 });
  const sry = useSpring(ry, { stiffness: 90, damping: 16 });
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 22);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 16);
  };
  const leave = () => {
    rx.set(0);
    ry.set(0);
  };
  return (
    <div className="q3d-stage" onMouseMove={move} onMouseLeave={leave}>
      <div className="q3d-idle">
        <motion.div className="q3d" style={{ rotateX: srx, rotateY: sry }}>
          <span className="q3d-glow" />
          <span className="q3d-ring" />
          <div className="q3d-arch">
            <i className="q3d-mk">MK</i>
            <i className="q3d-beam" />
          </div>
          <div className="q3d-person">
            <img src={img.cutout} alt="Mahender Khurana" loading="lazy" />
          </div>
          <span className="q3d-tag">
            <small>Customer-first</small>
            <b>Since 1975</b>
          </span>
          <span className="q3d-floor" />
        </motion.div>
      </div>
    </div>
  );
}

export function QuoteBand() {
  return (
    <section className="quote-band">
      <div className="quote-glow" aria-hidden="true" />
      <div className="container quote-grid">
        <Reveal className="quote-photo" x={-40} y={0}>
          <Pop3D />
        </Reveal>
        <div className="quote-copy">
          <Quote className="quote-mark" size={64} strokeWidth={1.2} />
          <SplitText
            as="blockquote"
            className="quote-text"
            stagger={0.035}
            text={'Quality and customer satisfaction have always been *non-negotiable.* We build relationships that last beyond a single purchase.'}
          />
          <Reveal as="span" className="quote-by" delay={0.3}>
            <i /> The customer-first philosophy
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Market */
export function MarketSection() {
  return (
    <section className="section market theme-light">
      <div className="container">
        <SectionHead
          kicker="A changing market"
          title={'Jewellery is no longer\njust *an investment.*'}
          desc="Over the years the Indian jewellery market has undergone remarkable transformation – and the brands that listen will lead it."
          light
        />
        <div className="market-grid">
          {market.map((m, i) => (
            <Reveal key={m.title} delay={i * 0.1} className="market-card">
              <span className="market-n">0{i + 1}</span>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Vision */
export function Vision() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);
  return (
    <section className="vision" ref={ref}>
      <motion.img className="vision-bg" src={img.showroom} alt="" style={{ y }} loading="lazy" />
      <div className="vision-shade" />
      <div className="container vision-inner">
        <Eyebrow>Looking ahead</Eyebrow>
        <SplitText
          text={'To make Sunder Jewellers one of\n*North India’s most respected*\nlifestyle jewellery brands.'}
          className="h2 vision-title"
        />
        <Reveal as="p" className="vision-text" delay={0.2}>
          With nearly five decades of family legacy, a growing leadership team and an unwavering commitment to
          excellence, Sunder Group continues to strengthen its position in India’s jewellery industry – carrying
          forward the trust built over generations.
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ People */
const initials = (n) =>
  n
    .split(' ')
    .map((x) => x[0])
    .join('')
    .slice(0, 2);

export function PeopleGrid() {
  return (
    <div className="people-grid">
      {people.map((p, i) => (
        <Reveal key={p.name} delay={(i % 3) * 0.09}>
          <Spot className="person-card">
            <span className="person-n">0{i + 1}</span>
            <div className="person-avatar">
              <span>{initials(p.name)}</span>
            </div>
            <h3>{p.name}</h3>
            <p>{p.role}</p>
            <i className="person-line" />
          </Spot>
        </Reveal>
      ))}
    </div>
  );
}

export function PeopleSection() {
  return (
    <section className="section people">
      <div className="container">
        <SectionHead
          kicker="The people behind the legacy"
          title={'Leadership across\n*generations.*'}
          link="Meet the leadership"
          to="/leadership"
        />
        <PeopleGrid />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Media */
export function MediaCard({ m, i = 0, big = false }) {
  return (
    <Reveal delay={(i % 3) * 0.08} className={big ? 'media-big' : ''}>
      <a className={`media-card ${big ? 'is-big' : ''}`} href={m.url} target="_blank" rel="noreferrer">
        <div className="media-img">
          <img src={m.image} alt="" loading="lazy" />
          <span className="media-source">{m.source}</span>
        </div>
        <div className="media-body">
          <small>{m.kind}</small>
          <h3>{m.title}</h3>
          <span className="media-cta">
            {m.cta} <ArrowUpRight size={18} />
          </span>
        </div>
      </a>
    </Reveal>
  );
}

export function MediaSection() {
  const [first, ...rest] = media;
  return (
    <section className="section media-section theme-light">
      <div className="container">
        <SectionHead
          kicker="In the spotlight"
          title={'Stories, perspectives\n& *coverage.*'}
          link="View all media"
          to="/media"
          light
        />
        <div className="media-layout">
          <MediaCard m={first} big />
          <div className="media-stack">
            {rest.slice(0, 2).map((m, i) => (
              <MediaCard key={m.url} m={m} i={i + 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Music teaser */
export function MusicTeaser() {
  const yt = socials.find((s) => s.name === 'YouTube').url;
  return (
    <section className="section music-teaser">
      <div className="container music-teaser-grid">
        <div>
          <Eyebrow>Beyond business</Eyebrow>
          <SplitText text={'A different rhythm\nto the *journey.*'} className="h2" />
          <Reveal as="p" delay={0.15} className="lead">
            Mahender Khurana also shares song covers and devotional music through his social channels – another way
            to connect, express and share moments beyond the world of business.
          </Reveal>
          <Reveal delay={0.25} className="row-gap">
            <Btn href={yt} icon={<Youtube size={18} />}>
              Watch on YouTube
            </Btn>
            <Link to="/music" className="text-link">
              <span>More about the music</span>
              <ArrowUpRight size={18} />
            </Link>
          </Reveal>
        </div>
        <Reveal className="vinyl-wrap" delay={0.2}>
          <Vinyl />
        </Reveal>
      </div>
    </section>
  );
}

export function Vinyl() {
  return (
    <div className="vinyl" aria-hidden="true">
      <div className="vinyl-disc">
        <i className="groove g1" />
        <i className="groove g2" />
        <i className="groove g3" />
        <div className="vinyl-label">
          <Music2 size={30} />
          <small>MK</small>
        </div>
      </div>
      <div className="eq">
        {Array.from({ length: 9 }).map((_, i) => (
          <i key={i} style={{ '--d': `${(i * 0.17) % 1}s`, '--h': `${30 + ((i * 37) % 60)}%` }} />
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ CTA band */
export function CtaBand({ kicker = 'Continue the conversation', title = 'Every meaningful journey\n*begins with a conversation.*', to = '/contact', cta = 'Get in touch' }) {
  return (
    <section className="cta-band">
      <Marquee className="cta-marquee" items={['Let’s connect', 'Let’s connect', 'Let’s connect']} speed={45} outline />
      <div className="container cta-inner">
        <Eyebrow center>{kicker}</Eyebrow>
        <SplitText text={title} className="h2 cta-title" />
        <Reveal delay={0.2}>
          <Btn to={to} size="lg">
            {cta}
          </Btn>
        </Reveal>
      </div>
    </section>
  );
}
