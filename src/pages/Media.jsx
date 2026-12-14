import { ArrowUpRight, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import PageHero from '../components/sections/PageHero';
import { CtaBand, MediaCard } from '../components/sections/Blocks';
import { Eyebrow, SectionHead, SplitText } from '../components/ui/Text';
import { Reveal } from '../components/ui/Motion.jsx';
import { Btn } from '../components/ui/Button';
import { img, media, socials } from '../data/content';
import { useDocTitle } from '../hooks/useDocTitle';

const icons = { Instagram, Facebook, LinkedIn: Linkedin, YouTube: Youtube };

export default function Media() {
  useDocTitle('Media | Mahender Khurana');
  const [first, ...rest] = media;
  return (
    <>
      <PageHero
        kicker="Press & perspectives"
        crumb="Media"
        word="PRESS"
        title={'In the\n*media.*'}
        desc="Selected stories and platforms connected with Mahender Khurana and Sunder Group."
        image={img.jewellery}
        imageAlt="Sunder Jewellers"
      />

      <section className="section media-page theme-light">
        <div className="container">
          <SectionHead kicker="Featured story" title={'The rise of\n*Sunder Group.*'} light />
          <div className="media-layout">
            <MediaCard m={first} big />
            <div className="editorial">
              <Eyebrow light>From the story</Eyebrow>
              <Reveal as="blockquote" delay={0.1}>
                “Few businesses successfully preserve tradition while embracing modern consumer expectations. Sunder
                Group has managed to achieve exactly that.”
              </Reveal>
              <Reveal as="p" delay={0.2}>
                Published by Startup Times – a look at the family’s business journey, changing jewellery preferences
                and the group’s long-term vision.
              </Reveal>
              <Reveal delay={0.3}>
                <Btn href={first.url} variant="dark">
                  Read on Startup Times
                </Btn>
              </Reveal>
            </div>
          </div>

          <div className="media-grid">
            {rest.map((m, i) => (
              <MediaCard key={m.url} m={m} i={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="section social-section">
        <div className="container">
          <SectionHead kicker="Follow along" title={'On the\n*official channels.*'} />
          <div className="social-grid">
            {socials.map((s, i) => {
              const I = icons[s.name] || ArrowUpRight;
              return (
                <Reveal key={s.name} delay={i * 0.08}>
                  <a className="social-card" href={s.url} target="_blank" rel="noreferrer">
                    <I size={30} strokeWidth={1.3} />
                    <b>{s.name}</b>
                    <span>
                      Visit profile <ArrowUpRight size={16} />
                    </span>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand kicker="Media enquiries" title={'Writing a story?\n*Let’s talk.*'} />
    </>
  );
}
