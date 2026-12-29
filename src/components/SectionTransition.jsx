import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { easeCurve, sectionRevealVariants, VIEWPORT_CONFIG } from '../utils/motionVariants';

export default function SectionTransition({ id, children, className = '' }) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['end 35%', 'end start'],
  });

  const exitOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.72]);
  const exitY = useTransform(scrollYProgress, [0, 1], [0, -18]);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`relative scroll-mt-16 overflow-x-clip ${className}`}
    >
      {/* Distinct Electric-Blue Section Entry Sweep */}
      <div aria-hidden="true" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative h-px w-full overflow-hidden bg-[var(--border)]/60">
          <motion.div
            initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.85, ease: easeCurve }}
            className="h-full w-full origin-left bg-gradient-to-r from-[#2563EB] via-[#60A5FA] to-transparent"
          />
        </div>
      </div>

      {/* Soft blue ambient gradient wash at section top */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? { opacity: 0.4 } : { opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 0.9, ease: easeCurve }}
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-44 w-[min(780px,90vw)] -translate-x-1/2 rounded-full bg-[#2563EB]/[0.05] blur-[72px] dark:bg-[#3B82F6]/[0.09]"
      />

      {/* Section Content Entrance + Subtle Scroll Exit */}
      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: exitOpacity, y: exitY }}
      >
        <motion.div
          variants={prefersReducedMotion ? undefined : sectionRevealVariants}
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView={prefersReducedMotion ? undefined : 'visible'}
          viewport={VIEWPORT_CONFIG}
        >
          {children}
        </motion.div>
      </motion.div>
    </section>
  );
}
