import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { RESUME_DATA } from "../../lib/data";

const TITLES = [
  "AI Systems Engineer",
  "Full-Stack Developer",
  "Product Builder",
  "UI/UX Designer",
  "Frontend Developer",
  "Backend Developer",
  "Machine Learning Engineer",
  "Computer Vision Engineer",
  "Creative Technologist",
  RESUME_DATA.name
];

export default function RotatingTitleCard() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    // Removed interval in favor of hover/mousemove updates
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    setIndex((prev) => (prev + 1) % TITLES.length);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="w-full max-w-5xl mx-auto my-12"
    >
      <div 
        className="rounded-3xl bg-[#0d131f] border border-slate-800 relative overflow-hidden text-center select-none py-10 px-6 shadow-2xl"
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Dynamic Radial Cursor Spotlight */}
        <div 
          className="absolute inset-0 pointer-events-none transition-opacity duration-700 ease-out z-0"
          style={{ 
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(350px circle at ${pos.x}px ${pos.y}px, rgba(56, 189, 248, 0.22), rgba(168, 85, 247, 0.12) 40%, transparent 80%)` 
          }}
        />

        <div className="relative z-10 flex flex-col items-center justify-center gap-4 h-auto pointer-events-none">
          
          {/* Top pill badge */}
          <div className="text-xs uppercase tracking-widest font-bold text-cyan-400 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 shadow-[0_0_15px_rgba(34,211,238,0.1)]">
            INNOVATE & BUILD
          </div>

          {/* Auto-Rotating Role Titles with Motion & Blur */}
          <div className="relative h-20 w-full flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.h2
                key={index}
                initial={{ opacity: 0, y: 15, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -15, filter: "blur(4px)" }}
                transition={{ duration: 0.5 }}
                className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight absolute text-center w-full"
              >
                {TITLES[index]}
              </motion.h2>
            </AnimatePresence>
          </div>

          {/* Bottom helper text */}
          <div className="text-xs text-slate-400 font-mono mt-2">
            Move cursor to illuminate
          </div>
          
        </div>
      </div>
    </motion.div>
  );
}
