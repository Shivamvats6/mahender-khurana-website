import PageHero from '../components/sections/PageHero';
import Stats from '../components/sections/Stats';
import { CtaBand, Values } from '../components/sections/Blocks';
import { Eyebrow, SplitText, WordScroll } from '../components/ui/Text';
import { Parallax, Reveal } from '../components/ui/Motion.jsx';
import { img, site } from '../data/content';
import { useDocTitle } from '../hooks/useDocTitle';

const chapters = [
  {
    h: 'The roots',
    p: [
      'The roots of the business date back to 1975, when Late Shri Sunder Lal Khurana established Sunder Embroidery after retiring from the Indian Air Force. What began as a modest family enterprise gradually evolved into a respected business.',
      'In 1993, the family expanded into retail with Sunder Emporium in Chandigarh – and in 2003, Mahender Khurana fulfilled a long-held dream by launching Sunder Jewellers.',
    ],
  },
  {
    h: 'A growing family',
    p: [
      'The company started with only four employees. Today, Sunder Group has grown into an organisation with more than 170 team members while remaining firmly rooted in family values.',
      'Alongside Mahender Khurana, family members including Harjinder Khurana, Gaurav Khurana and the next generation – Kevin, Mehul and Manan Khurana – continue contributing to the company’s growth and expansion.',
    ],
  },
  {
    h: 'Customers first',
    p: [
      'For Mahender Khurana, quality and customer satisfaction have always been non-negotiable. Rather than focusing solely on sales, the company has prioritised long-term relationships built on honesty, transparency and personalised service.',
      'This customer-first philosophy has helped Sunder Jewellers build a loyal clientele and receive recognition for its commitment to service excellence.',
    ],
  },
  {
    h: 'Design with heritage',
    p: [
      'Drawing inspiration from jewellery traditions across India, Sunder Jewellers offers collections that cater to diverse regional preferences while maintaining consistent standards of craftsmanship and purity.',
      'The brand combines traditional craftsmanship with modern aesthetics – contemporary designs, lightweight jewellery, bridal collections, men’s jewellery and customised creations – offering premium quality at competitive prices.',
    ],
  },
  {
    h: 'The road ahead',
    p: [
      'Despite the rapid growth of organised retail and changing market dynamics, Mahender Khurana believes the future belongs to businesses that continue innovating while staying true to their core values.',
      'He sees enormous opportunities for jewellery brands that adapt to evolving consumer expectations without compromising authenticity.',
    ],
  },
];

const facts = [
  ['Based in', site.location],
  ['Associated with', 'Sunder Jewellers · Sunder Group'],
  ['Family roots', 'Since 1975'],
  ['Beyond business', 'Music & devotional covers'],
];

export default function About() {
  useDocTitle('About | Mahender Khurana');
  return (
    <>
      <PageHero
        kicker="The person behind the enterprise"
        crumb="About"
        word="ABOUT"
        title={'About Mahender\n*Khurana.*'}
        desc="A Chandigarh-based businessman and entrepreneur associated with Sunder Jewellers and Sunder Group – whose journey reflects family enterprise, customer trust and an evolving jewellery market."
        image={img.portrait}
        imageAlt="Mahender Khurana"
        position="50% 20%"
      />

      <section className="section about-story">
        <div className="container about-grid">
          <div className="about-sticky">
            <Reveal className="about-photo" x={-40} y={0}>
              <Parallax src={img.trio} alt="Mahender Khurana with family" amount={6} />
              <span className="about-photo-tag">Three generations of enterprise</span>
            </Reveal>
            <Reveal className="facts" delay={0.15}>
              {facts.map(([k, v]) => (
                <div key={k}>
                  <small>{k}</small>
                  <b>{v}</b>
                </div>
              ))}
            </Reveal>
          </div>

          <div className="about-chapters">
            <Eyebrow>The story</Eyebrow>
            <SplitText text={'Business is built on\n*trust, over time.*'} className="h2" />
            {chapters.map((c, i) => (
              <Reveal key={c.h} className="chapter" y={50}>
                <div className="chapter-head">
                  <span>0{i + 1}</span>
                  <h3>{c.h}</h3>
                </div>
                {c.p.map((t) => (
                  <p key={t.slice(0, 20)}>{t}</p>
                ))}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section statement theme-light">
        <div className="container statement-inner">
          <Eyebrow light>His outlook</Eyebrow>
          <WordScroll
            className="statement-text"
            text="Respect for the family’s beginnings, and an openness to *new designs,* new expectations and the *next generation* of leadership."
          />
        </div>
      </section>

      <Values />
      <Stats />
      <CtaBand
        kicker="The story continues"
        title={'Explore the milestones\n*that made the journey.*'}
        to="/journey"
        cta="Explore the journey"
      />
    </>
  );
}
