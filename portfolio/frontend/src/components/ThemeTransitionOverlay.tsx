import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function ThemeTransitionOverlay() {
  const [isActive, setIsActive] = useState(false);
  const [nextIsDark, setNextIsDark] = useState(false);

  useEffect(() => {
    const handleStart = (e: any) => {
      setNextIsDark(e.detail.nextIsDark);
      setIsActive(true);
    };
    const handleEnd = () => {
      // Add a small delay to let the background video load or CSS background settle
      setTimeout(() => {
        setIsActive(false);
      }, 800);
    };

    window.addEventListener('theme-transition-start', handleStart);
    window.addEventListener('theme-transition-end', handleEnd);
    return () => {
      window.removeEventListener('theme-transition-start', handleStart);
      window.removeEventListener('theme-transition-end', handleEnd);
    };
  }, []);

  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className={`fixed inset-0 z-[-40] pointer-events-none ${
            nextIsDark ? 'bg-[#050505]' : 'bg-zinc-50'
          }`}
        />
      )}
    </AnimatePresence>
  );
}
