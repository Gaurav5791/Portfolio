import { motion, useMotionValue, useTransform, useSpring, animate } from "motion/react";
import { useEffect, useState } from "react";
import { cn } from "../lib/utils";

export interface PendulumBadgeProps {
  children?: React.ReactNode;
  className?: string;
  cardWidth?: string;
}

export default function PendulumBadge({ 
  children, 
  className,
  cardWidth = "w-72 sm:w-80" 
}: PendulumBadgeProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [isDragging, setIsDragging] = useState(false);

  // Map x drag distance to rotational angle for pendulum physics
  const rotateX = useTransform(x, [-200, 200], [-30, 30]);
  
  // Spring physics for the heavy swinging momentum
  const rotate = useSpring(rotateX, { stiffness: 60, damping: 10, mass: 2 });
  
  // Subtle idle swing animation when not being interacted with
  const [idleRotate, setIdleRotate] = useState(0);

  useEffect(() => {
    let controls: any;
    if (!isDragging) {
       controls = animate(
        (value) => setIdleRotate(value),
        [-1.5, 1.5, -1.5],
        {
          repeat: Infinity,
          duration: 4,
          ease: "easeInOut",
        }
      );
    }
    return () => {
      if (controls) controls.stop();
    };
  }, [isDragging]);

  return (
    <div className={cn("relative flex flex-col items-center pt-8", className, cardWidth)}>
      
      {/* Anchor Point (Wall mount) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 z-30">
        <div className="w-5 h-5 rounded-full bg-zinc-200 dark:bg-zinc-800 border-[3px] border-zinc-400 dark:border-zinc-600 shadow-[0_4px_10px_rgba(0,0,0,0.15)] flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-zinc-500" />
        </div>
      </div>

      {/* Assembly Container handles the idle swing */}
      <motion.div
        animate={{ rotate: isDragging ? 0 : idleRotate }}
        style={{ transformOrigin: "top center" }}
        className="w-full flex flex-col items-center z-10"
      >
        {/* Interactive Physics Element */}
        <motion.div
          drag
          onDragStart={() => setIsDragging(true)}
          onDragEnd={() => setIsDragging(false)}
          dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
          dragElastic={0.4}
          dragTransition={{ bounceStiffness: 150, bounceDamping: 6 }} 
          style={{ x, y, rotate, transformOrigin: "top center" }}
          className="relative flex flex-col items-center cursor-grab active:cursor-grabbing w-full"
        >
          {/* Rigid Strap */}
          <div className="w-2 h-24 shadow-inner z-0 relative bg-gradient-to-b from-zinc-300 via-zinc-400 to-zinc-500 dark:from-zinc-700 dark:via-zinc-600 dark:to-zinc-500" />
          
          {/* Metal Clip connecting strap to card */}
          <div className="w-8 h-6 -mt-1 bg-gradient-to-b from-zinc-300 to-zinc-400 dark:from-zinc-500 dark:to-zinc-600 rounded-t-sm rounded-b-md z-10 shadow-md border-b-2 border-zinc-500 dark:border-zinc-700 flex justify-center items-end pb-1 transition-colors duration-500">
            <div className="w-5 h-1.5 bg-zinc-500/50 dark:bg-zinc-800/50 rounded-full" />
          </div>

          {/* Badge Container (Glassmorphism) */}
          <div className="relative w-full rounded-2xl overflow-hidden glass-panel z-20 mt-1 pointer-events-none transition-colors duration-500">
            {children || (
               <div className="h-64 flex flex-col items-center justify-center p-6 text-center">
                 <div className="w-16 h-16 rounded-full bg-zinc-200 dark:bg-zinc-800 mb-4 animate-pulse transition-colors duration-500" />
                 <div className="h-4 w-3/4 bg-zinc-200 dark:bg-zinc-800 rounded mb-2 animate-pulse transition-colors duration-500" />
                 <div className="h-3 w-1/2 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse transition-colors duration-500" />
               </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
