import PageHero from '../components/sections/PageHero';
import { CtaBand, PeopleGrid, QuoteBand } from '../components/sections/Blocks';
import { Eyebrow, SectionHead, SplitText } from '../components/ui/Text';
import { Parallax, Reveal } from '../components/ui/Motion.jsx';
import { img } from '../data/content';
import { useDocTitle } from '../hooks/useDocTitle';

export default function Leadership() {
  useDocTitle('Leadership | Mahender Khurana');
  return (
    <>
      <PageHero
        kicker="People & purpose"
        crumb="Leadership"
        word="FAMILY"
        title={'Leadership\n*& family.*'}
        desc="The strength of a family enterprise lies in shared values, collective effort and a vision carried forward across generations."
        image={img.family}
        imageAlt="Sunder Group family"
        position="45% 40%"
      />

      <section className="section family-feature theme-light">
        <div className="container ff-grid">
          <div className="ff-copy">
            <Eyebrow light>Together, we build</Eyebrow>
            <SplitText text={'A family-led vision\n*for the future.*'} className="h2" />
            <Reveal as="p" delay={0.15}>
              Alongside Mahender Khurana, family members including Harjinder Khurana, Gaurav Khurana and the next
              generation – Kevin, Mehul and Manan Khurana – continue contributing to the growth and expansion of
              Sunder Group.
            </Reveal>
            <Reveal as="p" delay={0.25}>
              A growing leadership team, a shared set of values and an unwavering commitment to excellence carry the
              trust built over generations into the next chapter.
            </Reveal>
          </div>
          <Reveal className="ff-image" x={40} y={0}>
            <Parallax src={img.family} amount={7} position="45% 40%" />
          </Reveal>
        </div>
      </section>

      <section className="section people">
        <div className="container">
          <SectionHead kicker="The people" title={'A shared\n*journey.*'} />
          <PeopleGrid />
        </div>
      </section>

      <QuoteBand />
      <CtaBand kicker="Say hello" title={'Let’s start\n*a conversation.*'} />
    </>
  );
}
