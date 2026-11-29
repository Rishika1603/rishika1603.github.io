import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Preloader({
  onDone,
  onReveal,
}: {
  onDone: () => void;
  onReveal?: () => void;
}) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hold = reduce ? 250 : 1350;
    const exit = reduce ? 150 : 720;

    const leave = () => {
      onReveal?.();
      setLeaving(true);
      window.setTimeout(onDone, exit);
    };

    const holdTimer = window.setTimeout(leave, hold);
    const skip = () => {
      window.clearTimeout(holdTimer);
      leave();
    };

    window.addEventListener('keydown', skip, { once: true });
    window.addEventListener('pointerdown', skip, { once: true });

    return () => {
      window.clearTimeout(holdTimer);
      window.removeEventListener('keydown', skip);
      window.removeEventListener('pointerdown', skip);
    };
  }, [onDone, onReveal]);

  return (
    <motion.div
      className="fixed inset-0 z-[300] flex flex-col items-center justify-center bg-void"
      initial={{ y: 0 }}
      animate={leaving ? { y: '-101%' } : { y: 0 }}
      transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
      aria-hidden="true"
    >
      <div className="relative flex flex-col items-center">
        <svg width="104" height="104" viewBox="0 0 104 104" className="overflow-visible">
          <circle cx="52" cy="52" r="46" fill="none" stroke="rgba(243,241,245,0.08)" strokeWidth="1" />
          <motion.circle
            cx="52"
            cy="52"
            r="46"
            fill="none"
            stroke="#9575FF"
            strokeWidth="1.4"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.15, ease: 'easeInOut' }}
            style={{ rotate: -90, transformOrigin: '52px 52px' }}
          />
          <motion.circle
            cx="52"
            cy="6"
            r="3"
            fill="#D9A85B"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.4 }}
            style={{ transformOrigin: '52px 52px' }}
            className="animate-spin-slow"
          />
          <motion.text
            x="52"
            y="62"
            textAnchor="middle"
            fill="#F3F1F5"
            fontFamily="'Instrument Serif', Georgia, serif"
            fontSize="30"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
          >
            RV
          </motion.text>
        </svg>

        <motion.p
          className="mt-6 font-mono text-[10px] tracking-[0.36em] text-haze"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          CINEMATIC ENGINEERING
        </motion.p>

        <div className="mt-8 h-px w-40 overflow-hidden bg-white/10">
          <motion.div
            className="h-full bg-iris"
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
          />
        </div>
      </div>
    </motion.div>
  );
}
