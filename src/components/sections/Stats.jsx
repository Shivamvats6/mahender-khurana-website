import { Counter, Reveal } from '../ui/Motion.jsx';
import { stats } from '../../data/content';

export default function Stats({ light = false }) {
  return (
    <section className={`stats ${light ? 'theme-light' : ''}`}>
      <div className="container stats-grid">
        {stats.map((s, i) => (
          <Reveal key={s.label} className="stat" delay={i * 0.1}>
            <b className="stat-num">
              <Counter to={s.value} from={s.from} suffix={s.suffix} />
            </b>
            <span className="stat-label">{s.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
