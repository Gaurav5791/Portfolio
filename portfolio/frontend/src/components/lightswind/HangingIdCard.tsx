import { motion, useMotionValue, useTransform, useSpring, useMotionValueEvent, animate } from "motion/react";
import { cn } from "../../lib/utils";
import { useEffect, useState } from "react";

export const HangingIdCard = ({
  cardWidth = "w-72 sm:w-80",
  children,
}: any) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const [isDragging, setIsDragging] = useState(false);

  // Directly map x translation to rotation
  const rotateX = useTransform(x, [-200, 200], [-30, 30]);
  
  // Use a spring to smooth the rotation and make it feel heavy
  const rotate = useSpring(rotateX, { stiffness: 60, damping: 10, mass: 2 });
  
  // Create an internal state to track the idle swing rotation
  const [idleRotate, setIdleRotate] = useState(0);
  
  useEffect(() => {
    // We create a continuous smooth oscillation for the idle state.
    // If we're dragging or there's significant momentum from a recent drag, we stop the idle swing.
    let controls: any;
    
    if (!isDragging) {
       controls = animate(
        (value) => setIdleRotate(value),
        [-1.5, 1.5, -1.5],
        {
          repeat: Infinity,
          duration: 5,
          ease: "easeInOut",
        }
      );
    }

    return () => {
      if (controls) controls.stop();
    };
  }, [isDragging]);

  return (
    <div className={cn("relative flex flex-col items-center", cardWidth)}>
      {/* 
        We separate the continuous idle swing from the drag rotation.
        When dragging, we pause the idle swing so it doesn't fight the user's hand.
      */}
      <motion.div
        animate={{ rotate: isDragging ? 0 : idleRotate }}
        style={{ transformOrigin: "top center" }}
        className="w-full flex flex-col items-center z-10"
      >
        <motion.div
          drag
          onDragStart={() => setIsDragging(true)}
          onDragEnd={() => setIsDragging(false)}
          dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
          dragElastic={0.4}
          // Low damping so it swings back and forth heavily when let go
          dragTransition={{ bounceStiffness: 150, bounceDamping: 6 }} 
          style={{ x, y, rotate, transformOrigin: "top center" }}
          className="relative flex flex-col items-center cursor-grab active:cursor-grabbing w-full pt-[5vh]"
        >
          {/* Rope / Lanyard */}
          <div 
            className="w-1.5 h-[150px] -mb-2 shadow-inner z-0 relative transition-colors duration-500 bg-gradient-to-b from-zinc-200 via-zinc-300 to-zinc-400 dark:from-zinc-900 dark:via-zinc-700 dark:to-zinc-800" 
          >
            {/* The lanyard visually extends upwards, blending out */}
            <div className="absolute -top-32 left-0 w-full h-32 bg-gradient-to-t from-zinc-200 to-transparent dark:from-zinc-900 dark:to-transparent transition-colors duration-500" />
          </div>
          
          {/* Card Clip */}
          <div className="w-10 h-4 bg-zinc-300 dark:bg-zinc-400 rounded-md z-10 shadow-md border-b-4 border-zinc-400 dark:border-zinc-500 flex justify-center items-end pb-0.5 transition-colors duration-500">
            <div className="w-4 h-1 bg-zinc-500 dark:bg-zinc-800 rounded-full transition-colors duration-500" />
          </div>

          {/* Card Body */}
          <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl shadow-black/10 dark:shadow-black/50 border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-950 transition-colors duration-500 z-20">
            {children}
          </div>
        </motion.div>
      </motion.div>
      
      {/* Tooltip hint */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="mt-6 text-[10px] text-zinc-400 dark:text-zinc-500 font-bold tracking-widest uppercase flex items-center gap-2 transition-colors duration-500"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
        Drag or click the card
      </motion.div>
    </div>
  );
};
