import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(pointer: fine)').matches;
  });
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { stiffness: 450, damping: 32, mass: 0.4 });
  const springY = useSpring(cursorY, { stiffness: 450, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion || !enabled) return;

    const handleMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target;
      if (target && target.closest('a, button, input, textarea, [role="button"]')) {
        setInteractive(true);
      } else {
        setInteractive(false);
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [cursorX, cursorY, enabled, prefersReducedMotion]);

  if (!enabled || prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: interactive ? 1.45 : 1,
      }}
      transition={{ duration: 0.15 }}
      className="pointer-events-none fixed top-0 left-0 z-[90] h-7 w-7 rounded-full border border-[#2563EB]/45 bg-[#2563EB]/5 backdrop-blur-[1px]"
    />
  );
}
