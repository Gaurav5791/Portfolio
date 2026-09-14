import { motion } from "motion/react";
import { Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { useRef } from "react";
import { useState, useEffect } from "react";

export default function Header() {
  const [isDark, setIsDark] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const applySystemTheme = (event: MediaQueryListEvent | MediaQueryList) => {
      const nextIsDark = event.matches;
      setIsDark(nextIsDark);
      document.documentElement.classList.toggle('dark', nextIsDark);
    };

    applySystemTheme(mediaQuery);
    mediaQuery.addEventListener('change', applySystemTheme);
    return () => mediaQuery.removeEventListener('change', applySystemTheme);
  }, []);

    const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.volume = 0.2; // Keep it subtle and ambient
        audioRef.current.play().catch(e => console.log("Audio play failed:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleTheme = () => {
    const next = !isDark;
    
    // Trigger the overlay animation
    window.dispatchEvent(new CustomEvent('theme-transition-start', { detail: { nextIsDark: next } }));
    
    // Wait for the overlay to fully fade in (400ms) before swapping classes
    setTimeout(() => {
      setIsDark(next);
      if (next) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      
      // Tell overlay to begin fading out
      window.dispatchEvent(new Event('theme-transition-end'));
    }, 400);
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-6 py-4 md:px-12 glass-panel border-x-0 border-t-0"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-800 flex items-center justify-center font-bold text-black dark:text-white text-sm">
          GG
        </div>
        <div className="hidden md:flex flex-col">
          <span className="text-sm font-bold text-black dark:text-white leading-tight">Gaurav Gupta</span>
          <span className="text-[10px] tracking-widest uppercase text-zinc-500 dark:text-zinc-400 font-medium">Portfolio</span>
        </div>
      </div>
      
      <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600 dark:text-zinc-400">
        <a href="#hero" className="hover:text-black dark:hover:text-white transition-colors">Home</a>
        <a href="#about" className="hover:text-black dark:hover:text-white transition-colors">About</a>
        <a href="#education" className="hover:text-black dark:hover:text-white transition-colors">Education</a>
        <a href="#career" className="hover:text-black dark:hover:text-white transition-colors">Career</a>
        <a href="#projects" className="hover:text-black dark:hover:text-white transition-colors">Projects</a>
      </nav>
      
            <div className="flex items-center gap-3">
        {/* Hidden Audio Element */}
        <audio 
          ref={audioRef} 
          src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" 
          loop 
          preload="none" 
        />
        
        {/* Audio Toggle */}
        <button 
          onClick={toggleAudio}
          className="p-2.5 rounded-full border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
          aria-label="Toggle ambient sound"
        >
          {isPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>

        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme}
          className="p-2.5 rounded-full border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
          aria-label="Toggle theme"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>
    </motion.header>
  );
}
