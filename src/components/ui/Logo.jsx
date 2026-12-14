import { useId } from 'react';

/** The MK crest – double ring, rotating dotted orbit, gold gradient monogram */
export function LogoMark({ size = 60 }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg className="logo-mark" viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a8812f" />
          <stop offset=".35" stopColor="#f3dc9d" />
          <stop offset=".6" stopColor="#c9a24f" />
          <stop offset="1" stopColor="#f3dc9d" />
        </linearGradient>
      </defs>
      <circle className="lm-ring" cx="50" cy="50" r="47" fill="none" stroke={`url(#g${id})`} strokeWidth="1.3" />
      <circle className="lm-orbit" cx="50" cy="50" r="41" fill="none" stroke={`url(#g${id})`} strokeWidth="1.4" strokeDasharray="0.5 5.2" strokeLinecap="round" />
      <circle cx="50" cy="50" r="34.5" fill="rgba(201,162,79,.07)" stroke={`url(#g${id})`} strokeWidth=".7" />
      {/* four diamonds */}
      {[
        [50, 3],
        [97, 50],
        [50, 97],
        [3, 50],
      ].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y - 3.2} L${x + 3.2} ${y} L${x} ${y + 3.2} L${x - 3.2} ${y} Z`} fill={`url(#g${id})`} />
      ))}
      <text x="50" y="62.5" textAnchor="middle" className="lm-text" fill={`url(#g${id})`}>
        MK
      </text>
    </svg>
  );
}

/** Crest + wordmark lockup. size: md (header) | lg (footer / menu) */
export function Logo({ size = 'md', showTag = true }) {
  return (
    <span className={`logo logo-${size}`}>
      <LogoMark size={size === 'lg' ? 84 : 62} />
      <span className="logo-word">
        <b>
          Mahender <span>Khurana</span>
        </b>
        {showTag && <small>Entrepreneur · Business Leader</small>}
      </span>
    </span>
  );
}
