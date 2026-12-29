import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { easeCurve } from '../utils/motionVariants';

export default function InitialLoader({ onComplete }) {
  const prefersReducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      const timer = setTimeout(onComplete, 200);
      return () => clearTimeout(timer);
    }

    const start = performance.now();
    const duration = 2250; // ~2.25s cinematic intro
    let frameId;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        frameId = requestAnimationFrame(tick);
      } else {
        setTimeout(onComplete, 180);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [onComplete, prefersReducedMotion]);

  const nameWords = personalInfo.name.split(' ');

  return (
    <motion.div
      key="cinematic-loader"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.02,
        transition: { duration: 0.55, ease: easeCurve },
      }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#0B1530] px-6 text-white"
      aria-label="Loading portfolio"
    >
      {/* Subtle electric-blue ambient light */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0.15, scale: 0.85 }}
        animate={{ opacity: [0.2, 0.45, 0.25], scale: [0.9, 1.12, 1] }}
        transition={{ duration: 2.2, ease: 'easeInOut' }}
        className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#2563EB]/30 blur-[100px]"
      />

      <div className="relative flex flex-col items-center">
        {/* Animated NA Monogram with electric-blue ring glow */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.75 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: easeCurve }}
          className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-[#3B82F6]/40 bg-[#101D3D] shadow-[0_0_50px_-10px_rgba(37,99,235,0.65)]"
        >
          <motion.span
            initial={{ opacity: 0, letterSpacing: '0.15em' }}
            animate={{ opacity: 1, letterSpacing: '-0.03em' }}
            transition={{ duration: 0.7, delay: 0.15, ease: easeCurve }}
            className="text-2xl font-extrabold text-white"
          >
            {personalInfo.initials}
          </motion.span>

          {!prefersReducedMotion && (
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0.7, scale: 0.95 }}
              animate={{ opacity: 0, scale: 1.45 }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
              className="absolute inset-0 rounded-2xl border border-[#3B82F6]/60"
            />
          )}
        </motion.div>

        {/* Smooth word-by-word name reveal */}
        <div className="mt-6 flex items-center gap-2 overflow-hidden">
          {nameWords.map((word, idx) => (
            <motion.span
              key={word}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.45 + idx * 0.14,
                ease: easeCurve,
              }}
              className="text-xl font-bold tracking-tight text-white sm:text-2xl"
            >
              {word}
            </motion.span>
          ))}
        </div>

        <motion.p
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.85, ease: easeCurve }}
          className="mt-1.5 text-xs font-medium tracking-[0.2em] text-blue-300/80 uppercase"
        >
          Full Stack Developer · AI/ML
        </motion.p>

        {/* Minimal electric-blue progress bar */}
        <div className="mt-7 h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#2563EB] via-[#60A5FA] to-[#2563EB]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
}
