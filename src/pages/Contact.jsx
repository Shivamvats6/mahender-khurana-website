import { useState } from 'react';
import { ArrowUpRight, Facebook, Globe, Instagram, Linkedin, MapPin, Send, Youtube } from 'lucide-react';
import PageHero from '../components/sections/PageHero';
import { Eyebrow, SplitText } from '../components/ui/Text';
import { Reveal } from '../components/ui/Motion.jsx';
import { Btn } from '../components/ui/Button';
import { site, socials } from '../data/content';
import { useDocTitle } from '../hooks/useDocTitle';

const icons = { Instagram, Facebook, LinkedIn: Linkedin, YouTube: Youtube };
const topics = ['Media enquiry', 'Business conversation', 'Collaboration', 'Something else'];

export default function Contact() {
  useDocTitle('Contact | Mahender Khurana');
  const [topic, setTopic] = useState(topics[0]);
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = `Name: ${d.get('name')}\nEmail: ${d.get('email')}\nTopic: ${topic}\n\n${d.get('message')}`;
    // Opens the visitor's email app. Set `site.email` in src/data/content.js to pre-fill the recipient.
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`${topic} – ${d.get('name')}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <>
      <PageHero
        kicker="Start a conversation"
        crumb="Contact"
        word="HELLO"
        title={'Let’s\n*connect.*'}
        desc="For media enquiries, business conversations and professional correspondence."
      />

      <section className="section contact-section">
        <div className="container contact-grid">
          <div className="contact-info">
            <Eyebrow>Get in touch</Eyebrow>
            <SplitText text={'Good conversations\n*create possibilities.*'} className="h2" />
            <Reveal as="p" delay={0.15}>
              Use the form to share a message, or connect through the official profiles below.
            </Reveal>

            <Reveal className="info-card" delay={0.2}>
              <MapPin size={22} strokeWidth={1.4} />
              <div>
                <small>Based in</small>
                <b>{site.location}</b>
              </div>
            </Reveal>
            <Reveal className="info-card" delay={0.28}>
              <Globe size={22} strokeWidth={1.4} />
              <div>
                <small>Brand website</small>
                <a href={site.website} target="_blank" rel="noreferrer">
                  sunderjewellers.com <ArrowUpRight size={15} />
                </a>
              </div>
            </Reveal>

            <Reveal className="contact-socials" delay={0.35}>
              {socials.map((s) => {
                const I = icons[s.name] || ArrowUpRight;
                return (
                  <a key={s.name} href={s.url} target="_blank" rel="noreferrer" aria-label={s.name} className="social-dot">
                    <I size={20} />
                  </a>
                );
              })}
            </Reveal>
          </div>

          <Reveal className="form-wrap" delay={0.15} y={60}>
            <form className="contact-form" onSubmit={submit}>
              <div className="form-title">Send a message</div>
              <div className="chips" role="radiogroup" aria-label="Topic">
                {topics.map((t) => (
                  <button
                    type="button"
                    key={t}
                    role="radio"
                    aria-checked={topic === t}
                    className={`chip ${topic === t ? 'is-on' : ''}`}
                    onClick={() => setTopic(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <div className="form-row">
                <label className="field">
                  <input name="name" required placeholder=" " autoComplete="name" />
                  <span>Your name</span>
                </label>
                <label className="field">
                  <input name="email" type="email" required placeholder=" " autoComplete="email" />
                  <span>Email address</span>
                </label>
              </div>
              <label className="field">
                <textarea name="message" rows="5" required placeholder=" " />
                <span>Your message</span>
              </label>
              <div className="form-foot">
                <Btn type="submit" size="lg" icon={<Send size={18} />}>
                  Send message
                </Btn>
                <small>{sent ? 'Your email app should now be open – just press send.' : 'Opens your email app to send the message.'}</small>
              </div>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
