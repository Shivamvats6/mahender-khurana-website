import { useEffect, useRef, useState } from 'react';
import {
  motion,
  animate,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ease } from './easing';
import { useApp } from '../../context';

/** Fade + slide up when scrolled into view */
export function Reveal({
  children,
  as = 'div',
  className = '',
  delay = 0,
  y = 44,
  x = 0,
  amount = 0.15,
  ...rest
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount, margin: '0px 0px -5% 0px' });
  const { ready } = useApp();
  const Comp = motion[as];
  return (
    <Comp
      ref={ref}
      className={className}
      initial={{ opacity: 0, y, x }}
      animate={inView && ready ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 1, delay, ease }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/** Image that drifts slowly while you scroll past it */
export function Parallax({ src, alt = '', className = '', amount = 12, position = 'center' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);
  return (
    <div ref={ref} className={`parallax ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ y, scale: 1 + (amount * 2) / 100 + 0.03, objectPosition: position }}
      />
    </div>
  );
}

/** Counts up when visible */
export function Counter({ to, from = 0, suffix = '', duration = 2.2 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [v, setV] = useState(from);
  useEffect(() => {
    if (!inView) return;
    const c = animate(from, to, {
      duration,
      ease,
      onUpdate: (l) => setV(Math.round(l)),
    });
    return () => c.stop();
  }, [inView, from, to, duration]);
  return (
    <span ref={ref}>
      {v}
      {suffix && <span className="counter-suffix">{suffix}</span>}
    </span>
  );
}

/** Element gently follows the cursor (desktop) */
export function Magnetic({ children, strength = 0.35, className = '' }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.25 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.25 });
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.div
      ref={ref}
      className={`magnetic ${className}`}
      style={{ x: sx, y: sy }}
      onMouseMove={move}
      onMouseLeave={leave}
    >
      {children}
    </motion.div>
  );
}

/** Infinite scrolling ribbon. Pass an array of strings. */
export function Marquee({ items, className = '', speed = 40, reverse = false, outline = false }) {
  const row = (k) => (
    <div className="marquee-row" aria-hidden={k > 0} key={k}>
      {items.map((t, i) => (
        <span className="marquee-item" key={i}>
          {t}
          <i className="marquee-dot" />
        </span>
      ))}
    </div>
  );
  return (
    <div className={`marquee ${outline ? 'is-outline' : ''} ${className}`}>
      <div
        className="marquee-track"
        style={{ animationDuration: `${speed}s`, animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        {row(0)}
        {row(1)}
      </div>
    </div>
  );
}
