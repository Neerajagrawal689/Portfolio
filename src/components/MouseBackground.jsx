import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function MouseBackground() {
  const prefersReducedMotion = useReducedMotion();
  const [finePointer] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(pointer: fine)').matches;
  });

  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 28, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 28, mass: 0.6 });

  const { scrollY } = useScroll();
  const orbOneY = useTransform(scrollY, [0, 2400], [0, -110]);
  const orbTwoY = useTransform(scrollY, [0, 2400], [0, 90]);

  useEffect(() => {
    if (prefersReducedMotion || !finePointer) return;

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX - 240);
      mouseY.set(e.clientY - 240);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [finePointer, mouseX, mouseY, prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle architectural dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.4] dark:opacity-[0.22]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, var(--border) 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Gentle parallax ambient lighting orbs */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: orbOneY }}
        className="absolute -top-36 right-[-8%] h-[420px] w-[420px] rounded-full bg-[#2563EB]/[0.06] blur-[110px] dark:bg-[#3B82F6]/[0.12]"
      />
      <motion.div
        style={prefersReducedMotion ? undefined : { y: orbTwoY }}
        className="absolute top-[42%] -left-32 h-[380px] w-[380px] rounded-full bg-[#2563EB]/[0.05] blur-[110px] dark:bg-[#2563EB]/[0.1]"
      />

      {/* Soft electric-blue radial glow following mouse on desktop */}
      {finePointer && !prefersReducedMotion && (
        <motion.div
          style={{
            x: smoothX,
            y: smoothY,
            willChange: 'transform',
          }}
          className="absolute top-0 left-0 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.11)_0%,rgba(37,99,235,0.03)_42%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(59,130,246,0.16)_0%,rgba(37,99,235,0.04)_45%,transparent_70%)]"
        />
      )}
    </div>
  );
}
