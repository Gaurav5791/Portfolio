import { motion } from "motion/react";
import { RESUME_DATA } from "../../lib/data";
import { ArrowUp } from "lucide-react";
import { useState } from "react";
import RotatingTitleCard from "./RotatingTitleCard";

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const [pos, setPos] = useState({ x: 0, y: 0 });

  return (
    <footer 
      className="relative pt-24 pb-12 overflow-hidden bg-transparent flex flex-col items-center transition-colors duration-500 group"
      onMouseMove={e => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-indigo-100 dark:from-indigo-900/10 to-transparent pointer-events-none transition-colors duration-500" />
      
      {/* Mouse Spotlight Effect for outer footer */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
        style={{ background: `radial-gradient(400px at ${pos.x}px ${pos.y}px, rgba(99, 102, 241, 0.08), transparent 80%)` }}
      />
      
      <div className="w-full max-w-7xl mx-auto px-6 mb-8 flex justify-between items-center z-10 relative">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center font-bold text-black dark:text-zinc-400 transition-colors duration-500">
            G
          </div>
          <div>
            <div className="font-bold text-black dark:text-zinc-200 transition-colors duration-500">{RESUME_DATA.name}</div>
            <div className="text-xs text-zinc-500 tracking-wider uppercase font-semibold transition-colors duration-500">{RESUME_DATA.title}</div>
          </div>
        </div>
        
        <button onClick={scrollToTop} className="flex items-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-zinc-100 transition-colors relative z-20">
          Back to top <ArrowUp className="w-4 h-4" />
        </button>
      </div>

      <div className="w-full max-w-7xl mx-auto px-6 relative z-10">
        <RotatingTitleCard />
      </div>

      <div className="w-full max-w-7xl mx-auto px-6 border-t border-zinc-200 dark:border-zinc-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-medium text-zinc-500 dark:text-zinc-600 z-10 relative transition-colors duration-500 pointer-events-none">
        <nav className="flex gap-6 pointer-events-auto">
          <a href="#hero" className="hover:text-black dark:hover:text-zinc-300 transition-colors">Home</a>
          <a href="#about" className="hover:text-black dark:hover:text-zinc-300 transition-colors">About</a>
          <a href="#projects" className="hover:text-black dark:hover:text-zinc-300 transition-colors">Projects</a>
          <a href="#education" className="hover:text-black dark:hover:text-zinc-300 transition-colors">Education</a>
        </nav>
        <div className="flex gap-2 items-center flex-wrap">
          <span>© {new Date().getFullYear()} {RESUME_DATA.name}.</span>
        </div>
      </div>
    </footer>
  );
}
