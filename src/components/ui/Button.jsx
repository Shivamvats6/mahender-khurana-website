import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Magnetic } from './Motion.jsx';

/**
 * Premium button – gold fill sweep, text roll and arrow slide on hover.
 * variant: gold | outline | light      size: sm | md | lg
 */
export function Btn({
  to,
  href,
  children,
  variant = 'gold',
  size = 'md',
  icon = <ArrowUpRight size={18} />,
  className = '',
  magnetic = true,
  ...rest
}) {
  const inner = (
    <>
      <span className="btn-fill" />
      <span className="btn-label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
      {icon && <span className="btn-icon">{icon}</span>}
    </>
  );
  const cls = `btn btn-${variant} btn-${size} ${className}`;
  let el;
  if (to) {
    el = (
      <Link to={to} className={cls} {...rest}>
        {inner}
      </Link>
    );
  } else if (href) {
    el = (
      <a href={href} target="_blank" rel="noreferrer" className={cls} {...rest}>
        {inner}
      </a>
    );
  } else {
    el = (
      <button className={cls} {...rest}>
        {inner}
      </button>
    );
  }
  return magnetic ? <Magnetic strength={0.25}>{el}</Magnetic> : el;
}
