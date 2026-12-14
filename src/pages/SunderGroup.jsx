import PageHero from '../components/sections/PageHero';
import Collections from '../components/sections/Collections';
import { CtaBand, Values, Vision } from '../components/sections/Blocks';
import { Eyebrow, SectionHead, SplitText } from '../components/ui/Text';
import { Parallax, Reveal } from '../components/ui/Motion.jsx';
import { Btn } from '../components/ui/Button';
import { img, site, ventures } from '../data/content';
import { useDocTitle } from '../hooks/useDocTitle';

export default function SunderGroup() {
  useDocTitle('Sunder Group | Mahender Khurana');
  return (
    <>
      <PageHero
        kicker="The family enterprise"
        crumb="Sunder Group"
        word="SUNDER"
        title={'Sunder Group.\n*Many chapters,*\n*one legacy.*'}
        desc="A family business journey spanning embroidery, retail and jewellery – with a continued focus on quality and customer trust."
        image={img.showroom}
        imageAlt="Sunder Jewellers showroom"
      />

      <section className="section group-feature">
        <div className="container gf-grid">
          <Reveal className="gf-image" x={-40} y={0}>
            <Parallax src={img.gold} amount={8} />
          </Reveal>
          <div className="gf-copy">
            <Eyebrow>The group today</Eyebrow>
            <SplitText text={'Tradition with\n*a contemporary outlook.*'} className="h2" />
            <Reveal as="p" delay={0.15}>
              From its early beginnings to a growing organisation of more than 170 team members, Sunder Group reflects
              the evolution of a family enterprise across generations – respectful of craft, open to change and rooted
              in trust.
            </Reveal>
            <Reveal delay={0.25}>
              <Btn href={site.website}>Visit Sunder Jewellers</Btn>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section group-ventures">
        <div className="container">
          <SectionHead kicker="The businesses" title={'Four chapters\n*of the group.*'} />
          <div className="gv-list">
            {ventures.map((v, i) => (
              <Reveal key={v.name} className={`gv-row ${i % 2 ? 'is-flip' : ''}`} y={60}>
                <div className="gv-img">
                  <Parallax src={v.image} amount={7} />
                  <span className="gv-year">{v.year}</span>
                </div>
                <div className="gv-body">
                  <span className="gv-n">0{i + 1}</span>
                  <h3>{v.name}</h3>
                  <p>{v.desc}</p>
                  {v.url && (
                    <Btn href={v.url} variant="outline" size="sm">
                      Explore brand
                    </Btn>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Collections light />
      <Vision />
      <Values />
      <CtaBand kicker="Visit the brand" title={'See the collections\n*in person.*'} to="/contact" cta="Get in touch" />
    </>
  );
}
