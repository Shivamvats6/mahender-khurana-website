import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import PageHero from '../components/sections/PageHero';
import { CtaBand } from '../components/sections/Blocks';
import { Eyebrow, SectionHead, SplitText } from '../components/ui/Text';
import { Counter, Parallax, Reveal } from '../components/ui/Motion.jsx';
import { img, timeline } from '../data/content';
import { useDocTitle } from '../hooks/useDocTitle';

export default function Journey() {
  useDocTitle('Journey | Mahender Khurana');
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.6', 'end 0.7'] });

  return (
    <>
      <PageHero
        kicker="1975 — Today"
        crumb="Journey"
        word="1975"
        title={'A journey built\n*over generations.*'}
        desc="The story of a family enterprise that evolved through ambition, resilience and a commitment to customer relationships."
        image={img.trio}
        imageAlt="Sunder Group family"
      />

      <section className="section timeline-section">
        <div className="container">
          <SectionHead kicker="The milestones" title={'From 1975\n*to today.*'} />

          <div className="vtimeline" ref={ref}>
            <div className="vt-line">
              <motion.i style={{ scaleY: scrollYProgress }} />
            </div>
            {timeline.map((t, i) => (
              <div className={`vt-row ${i % 2 ? 'is-right' : ''}`} key={t.year}>
                <span className="vt-dot" />
                <Reveal className="vt-card" x={i % 2 ? 50 : -50} y={30}>
                  <div className="vt-img">
                    <Parallax src={t.image} amount={6} />
                    <span className="vt-year">{t.year}</span>
                  </div>
                  <div className="vt-body">
                    <small>{t.tag}</small>
                    <h3>{t.title}</h3>
                    <p>{t.text}</p>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section then-now">
        <div className="container">
          <Eyebrow center>Growth, measured in people</Eyebrow>
          <div className="tn-grid">
            <Reveal className="tn-col">
              <small>Then</small>
              <b>
                <Counter to={4} />
              </b>
              <span>employees at the start</span>
            </Reveal>
            <Reveal className="tn-arrow" delay={0.15} aria-hidden="true">
              <svg viewBox="0 0 120 24" fill="none">
                <path d="M0 12h112M100 2l12 10-12 10" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </Reveal>
            <Reveal className="tn-col is-now" delay={0.3}>
              <small>Now</small>
              <b>
                <Counter to={170} suffix="+" duration={2.6} />
              </b>
              <span>team members</span>
            </Reveal>
          </div>
          <SplitText
            className="tn-text"
            as="p"
            stagger={0.03}
            text="Growth measured not only in scale, but in people, relationships and the work carried forward."
          />
        </div>
      </section>

      <CtaBand
        kicker="The businesses"
        title={'Meet the chapters\n*of Sunder Group.*'}
        to="/sunder-group"
        cta="Explore Sunder Group"
      />
    </>
  );
}
