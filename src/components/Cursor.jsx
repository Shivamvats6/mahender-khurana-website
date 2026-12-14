import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/** Custom gold cursor – only on devices with a real mouse */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState('idle'); // idle | link | view
  const [seen, setSeen] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 260, damping: 26, mass: 0.4 });
  const ry = useSpring(y, { stiffness: 260, damping: 26, mass: 0.4 });

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    setEnabled(true);
    document.documentElement.classList.add('has-cursor');
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setSeen(true);
    };
    const over = (e) => {
      const t = e.target.closest?.('a, button, input, textarea, [data-cursor]');
      if (!t) return setMode('idle');
      setMode(t.dataset.cursor || 'link');
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', over);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
      document.documentElement.classList.remove('has-cursor');
    };
  }, [x, y]);

  if (!enabled) return null;
  return (
    <>
      <motion.div className={`cursor-ring is-${mode}`} style={{ x: rx, y: ry, opacity: seen ? 1 : 0 }}>
        <span>{mode === 'view' ? 'Drag' : ''}</span>
      </motion.div>
      <motion.div className="cursor-dot" style={{ x, y, opacity: seen ? 1 : 0 }} />
    </>
  );
}
