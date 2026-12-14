import HeroHome from '../components/sections/HeroHome';
import Stats from '../components/sections/Stats';
import StackCards from '../components/sections/StackCards';
import VenturesScroll from '../components/sections/VenturesScroll';
import Collections from '../components/sections/Collections';
import {
  CtaBand,
  MarketSection,
  MediaSection,
  MusicTeaser,
  PeopleSection,
  QuoteBand,
  Values,
  Vision,
} from '../components/sections/Blocks';
import { Eyebrow, WordScroll } from '../components/ui/Text';
import { Reveal } from '../components/ui/Motion.jsx';
import { Btn } from '../components/ui/Button';
import { useDocTitle } from '../hooks/useDocTitle';

export default function Home() {
  useDocTitle('Mahender Khurana | Entrepreneur & Business Leader');
  return (
    <>
      <HeroHome />
      <Stats />

      <section className="section statement theme-light">
        <div className="container statement-inner">
          <Eyebrow light>Rooted in legacy</Eyebrow>
          <WordScroll
            className="statement-text"
            text="Few businesses successfully preserve tradition while embracing modern consumer expectations. *Sunder Group* has managed to achieve exactly that under the leadership of *Mahender Khurana* – whose journey reflects decades of dedication, innovation and customer trust."
          />
          <Reveal delay={0.1}>
            <Btn to="/about" variant="dark">
              Read the full story
            </Btn>
          </Reveal>
        </div>
      </section>

      <StackCards />
      <VenturesScroll />
      <QuoteBand />
      <Collections />
      <Values />
      <MarketSection />
      <Vision />
      <PeopleSection />
      <MediaSection />
      <MusicTeaser />
      <CtaBand />
    </>
  );
}
