import { Award, HeartHandshake, ShieldCheck, Sparkles } from 'lucide-react';
import PageHero from '../components/sections/PageHero';
import { CtaBand } from '../components/sections/Blocks';
import { Eyebrow, SectionHead, SplitText } from '../components/ui/Text';
import { Reveal } from '../components/ui/Motion.jsx';
import { awards } from '../data/content';
import { useDocTitle } from '../hooks/useDocTitle';

const pillars = [
  { icon: HeartHandshake, title: 'Service excellence', text: 'Sunder Jewellers has built a loyal clientele and received recognition for its commitment to service excellence.' },
  { icon: ShieldCheck, title: 'Purity & craftsmanship', text: 'Consistent standards of craftsmanship and purity across every collection, for every generation of customer.' },
  { icon: Sparkles, title: 'Trust over decades', text: 'Nearly five decades of family legacy – recognition earned one relationship at a time.' },
];

export default function Awards() {
  useDocTitle('Awards & Recognition | Mahender Khurana');
  return (
    <>
      <PageHero
        kicker="Milestones & recognition"
        crumb="Awards"
        word="HONOUR"
        title={'Recognition is a\n*shared achievement.*'}
        desc="Meaningful moments, industry recognition and the milestones that mark the journey of Sunder Group."
      />

      <section className="section awards-section">
        <div className="container">
          <SectionHead kicker="What we are recognised for" title={'Earned through\n*trust.*'} />
          <div className="pillars">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1} className="pillar">
                <span className="pillar-icon">
                  <p.icon size={28} strokeWidth={1.3} />
                </span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </div>

          {awards.length > 0 && (
            <div className="award-list">
              {awards.map((a) => (
                <Reveal key={a.title} className="award-row">
                  <span>{a.year}</span>
                  <div>
                    <h3>{a.title}</h3>
                    <small>{a.by}</small>
                    <p>{a.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section awards-note">
        <div className="container awards-empty">
          <Reveal className="award-mark">
            <Award size={40} strokeWidth={1.2} />
          </Reveal>
          <SplitText text={'Every milestone has\n*a story behind it.*'} className="h2" />
          <Reveal as="p" delay={0.15}>
            Official awards, dates and event moments will be showcased here as they are celebrated.
          </Reveal>
        </div>
      </section>

      <CtaBand kicker="Share an update" title={'Have a milestone\n*to celebrate?*'} cta="Write to us" />
    </>
  );
}
