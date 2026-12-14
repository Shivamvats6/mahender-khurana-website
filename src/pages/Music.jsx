import { ArrowUpRight, Play, Youtube } from 'lucide-react';
import PageHero from '../components/sections/PageHero';
import { CtaBand, Vinyl } from '../components/sections/Blocks';
import { Eyebrow, SectionHead, SplitText } from '../components/ui/Text';
import { Reveal } from '../components/ui/Motion.jsx';
import { Btn } from '../components/ui/Button';
import { img, socials, tracks } from '../data/content';
import { useDocTitle } from '../hooks/useDocTitle';

export default function Music() {
  useDocTitle('Music | Mahender Khurana');
  const yt = socials.find((s) => s.name === 'YouTube').url;
  const ig = socials.find((s) => s.name === 'Instagram').url;
  return (
    <>
      <PageHero
        kicker="Beyond business"
        crumb="Music"
        word="MUSIC"
        title={'A personal love\nfor *music.*'}
        desc="Music offers another way to connect, express and share moments beyond the world of business."
        image={img.portrait}
        imageAlt="Mahender Khurana"
        position="50% 20%"
      />

      <section className="section music-page">
        <div className="container music-feature">
          <Reveal className="vinyl-wrap" x={-30} y={0}>
            <Vinyl />
          </Reveal>
          <div>
            <Eyebrow>Music & personal interests</Eyebrow>
            <SplitText text={'A different rhythm\nto the *journey.*'} className="h2" />
            <Reveal as="p" delay={0.15} className="lead">
              Mahender Khurana shares song covers and devotional music through his social channels. Explore the latest
              videos and music updates on YouTube and Instagram.
            </Reveal>
            <Reveal delay={0.25} className="row-gap">
              <Btn href={yt} icon={<Youtube size={18} />}>
                Visit YouTube
              </Btn>
              <Btn href={ig} variant="outline">
                Instagram
              </Btn>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section tracks theme-light">
        <div className="container">
          <SectionHead kicker="Listen, watch & discover" title={'Covers &\n*devotional tracks.*'} light />
          <div className="track-list">
            {tracks.map((t, i) => (
              <Reveal key={t.title} delay={i * 0.1}>
                <a className="track" href={yt} target="_blank" rel="noreferrer">
                  <span className="track-play">
                    <Play size={18} fill="currentColor" />
                  </span>
                  <span className="track-n">0{i + 1}</span>
                  <span className="track-title">
                    <b>{t.title}</b>
                    <small>{t.kind}</small>
                  </span>
                  <span className="track-eq" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <i key={k} style={{ '--d': `${k * 0.15}s` }} />
                    ))}
                  </span>
                  <ArrowUpRight className="track-arrow" size={26} />
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand kicker="Stay in tune" title={'More to come,\n*on every channel.*'} to="/media" cta="See all channels" />
    </>
  );
}
