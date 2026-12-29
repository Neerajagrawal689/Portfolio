import { AnimatePresence, MotionConfig } from 'framer-motion';
import { useState } from 'react';
import BackToTop from './components/BackToTop';
import CustomCursor from './components/CustomCursor';
import Footer from './components/Footer';
import InitialLoader from './components/InitialLoader';
import MouseBackground from './components/MouseBackground';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import { ThemeProvider } from './context/ThemeContext';
import { useActiveSection } from './hooks/useActiveSection';
import HomePage from './pages/HomePage';

const SECTION_IDS = [
  'home',
  'about',
  'skills',
  'projects',
  'experience',
  'certifications',
  'contact',
];

const INTRO_STORAGE_KEY = 'na-portfolio-intro-seen';

export default function App() {
  const [loading, setLoading] = useState(() => {
    try {
      return !sessionStorage.getItem(INTRO_STORAGE_KEY);
    } catch {
      return true;
    }
  });

  const activeSection = useActiveSection(SECTION_IDS);

  const handleLoaderComplete = () => {
    setLoading(false);
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <AnimatePresence>
          {loading && <InitialLoader onComplete={handleLoaderComplete} />}
        </AnimatePresence>

        <ScrollProgress />
        <CustomCursor />
        <MouseBackground />
        <BackToTop />

        <div className="relative flex min-h-screen flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
          <Navbar activeSection={activeSection} />
          <div className="flex-1">
            <HomePage />
          </div>
          <Footer />
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}
