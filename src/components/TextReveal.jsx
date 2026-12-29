import { motion, useReducedMotion } from 'framer-motion';
import { easeCurve, VIEWPORT_CONFIG } from '../utils/motionVariants';

export default function TextReveal({
  text,
  as = 'h2',
  className = '',
  highlightWords = [],
  immediate = false,
  delay = 0,
}) {
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(' ');
  const MotionTag = motion[as] || motion.h2;

  if (prefersReducedMotion) {
    return (
      <MotionTag className={className}>
        {words.map((word, idx) => {
          const clean = word.replace(/[.,!?]/g, '');
          const isHighlighted = highlightWords.includes(clean);
          return (
            <span key={idx} className="inline-block mr-[0.26em]">
              {isHighlighted ? (
                <span className="bg-gradient-to-r from-[#2563EB] to-[#60A5FA] bg-clip-text text-transparent">
                  {word}
                </span>
              ) : (
                word
              )}
            </span>
          );
        })}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      initial="hidden"
      {...(immediate
        ? { animate: 'visible' }
        : { whileInView: 'visible', viewport: VIEWPORT_CONFIG })}
      className={className}
    >
      {words.map((word, idx) => {
        const clean = word.replace(/[.,!?]/g, '');
        const isHighlighted = highlightWords.includes(clean);

        return (
          <span key={idx} className="inline-block overflow-hidden align-bottom mr-[0.26em]">
            <motion.span
              variants={{
                hidden: { opacity: 0, y: '100%' },
                visible: {
                  opacity: 1,
                  y: '0%',
                  transition: {
                    duration: 0.55,
                    delay: delay + idx * 0.055,
                    ease: easeCurve,
                  },
                },
              }}
              className="relative inline-block"
            >
              {isHighlighted ? (
                <>
                  <span className="bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#60A5FA] bg-clip-text text-transparent">
                    {word}
                  </span>
                  <motion.span
                    aria-hidden="true"
                    variants={{
                      hidden: { scaleX: 0 },
                      visible: {
                        scaleX: 1,
                        transition: {
                          duration: 0.55,
                          delay: delay + idx * 0.045 + 0.2,
                          ease: easeCurve,
                        },
                      },
                    }}
                    className="absolute bottom-0 left-0 h-[2.5px] w-full origin-left rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA]"
                  />
                </>
              ) : (
                word
              )}
            </motion.span>
          </span>
        );
      })}
    </MotionTag>
  );
}
