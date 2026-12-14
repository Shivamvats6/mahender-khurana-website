import { Btn } from '../components/ui/Button';
import { SplitText } from '../components/ui/Text';
import { useDocTitle } from '../hooks/useDocTitle';

export default function NotFound() {
  useDocTitle('Page not found | Mahender Khurana');
  return (
    <section className="notfound">
      <div className="ph-bg" aria-hidden="true">
        <span className="hero-glow g1" />
      </div>
      <div className="nf-num" aria-hidden="true">
        404
      </div>
      <div className="container nf-inner">
        <SplitText text={'This page took\n*a different road.*'} as="h1" className="ph-title" delay={0.5} />
        <Btn to="/">Back to home</Btn>
      </div>
    </section>
  );
}
