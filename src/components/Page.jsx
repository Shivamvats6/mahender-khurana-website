import { motion } from 'framer-motion';
import { LogoMark } from './ui/Logo';
import { easeInOut } from './ui/easing';

/**
 * Wraps every route. A gold-edged curtain sweeps up to cover the old page,
 * then lifts away to reveal the new one.
 */
export default function Page({ children }) {
  return (
    <motion.div initial="in" animate="in" exit="out">
      {children}
      <motion.div
        className="curtain"
        aria-hidden="true"
        initial={{ y: '0%' }}
        animate={{ y: '-100%', transition: { duration: 1, ease: easeInOut, delay: 0.08 } }}
        exit={{ y: ['100%', '0%'], transition: { duration: 0.75, ease: easeInOut } }}
      >
        <LogoMark size={86} />
      </motion.div>
    </motion.div>
  );
}
