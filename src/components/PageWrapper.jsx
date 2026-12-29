import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { pageTransitionVariants } from '../utils/motionVariants';

export default function PageWrapper({ title, children }) {
  useEffect(() => {
    document.title = title
      ? `${title} | Neeraj Agrawal`
      : 'Neeraj Agrawal — Full Stack Developer & AI/ML Enthusiast';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [title]);

  return (
    <motion.main
      variants={pageTransitionVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-[calc(100vh-4rem)]"
    >
      {children}
    </motion.main>
  );
}
