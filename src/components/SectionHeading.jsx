import { motion, useReducedMotion } from 'framer-motion';
import { easeCurve, fadeUpVariants, VIEWPORT_CONFIG } from '../utils/motionVariants';
import TextReveal from './TextReveal';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  highlightWords = [],
  align = 'left',
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && (
        <motion.div
          variants={prefersReducedMotion ? undefined : fadeUpVariants}
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView={prefersReducedMotion ? undefined : 'visible'}
          viewport={VIEWPORT_CONFIG}
          className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/25 bg-[#DBEAFE]/70 px-3.5 py-1 text-xs font-semibold tracking-wide text-[#2563EB] dark:border-[#3B82F6]/30 dark:bg-[#2563EB]/15 dark:text-[#60A5FA]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
          {eyebrow}
        </motion.div>
      )}

      <TextReveal
        text={title}
        as="h2"
        highlightWords={highlightWords}
        delay={0.08}
        className="mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
      />

      {/* Subtle electric-blue accent underline under section heading */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 0.55, delay: 0.24, ease: easeCurve }}
        className={`mt-3 h-[3px] w-16 origin-left rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA] ${
          align === 'center' ? 'mx-auto' : ''
        }`}
      />

      {subtitle && (
        <motion.p
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.55, delay: 0.32, ease: easeCurve }}
          className="mt-3.5 text-base leading-relaxed text-[var(--text-secondary)]"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
