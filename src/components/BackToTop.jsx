import { AnimatePresence, motion, useScroll } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { easeCurve } from '../utils/motionVariants';
import Magnetic from './Magnetic';

export default function BackToTop() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    return scrollY.on('change', (latest) => {
      setVisible(latest > 450);
    });
  }, [scrollY]);

  const scrollToTop = () => {
    document.getElementById('home')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.25, ease: easeCurve }}
          className="fixed right-5 bottom-6 z-40 sm:right-8 sm:bottom-8"
        >
          <Magnetic strength={0.3}>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-primary)]/90 text-[var(--text-primary)] shadow-lg backdrop-blur-md transition-colors hover:border-[#2563EB]/50 hover:bg-[#2563EB] hover:text-white"
            >
              <ArrowUp className="h-4.5 w-4.5" />
            </button>
          </Magnetic>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
