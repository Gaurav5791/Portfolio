import { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useAnimationFrame } from 'motion/react';
import { Hand } from 'lucide-react';

export default function CustomCursor() {
  // Hide on touch devices
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsTouch(true);
    }
  }, []);

  // Raw mouse coordinates
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Main Cursor Springs (triangle + halo) - noticeably smoothed lag
  const springConfig = { stiffness: 180, damping: 18, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  // Trail Dot Springs (more lag for comet tail effect)
  const trailSpringConfig = { stiffness: 80, damping: 20, mass: 0.8 };
  const trailX = useSpring(mouseX, trailSpringConfig);
  const trailY = useSpring(mouseY, trailSpringConfig);

  // Rotation Spring
  const targetRotation = useMotionValue(-135); // Default top-left orientation (if base points right)
  const rotation = useSpring(targetRotation, { stiffness: 200, damping: 20 });

  const [isHoveringClickable, setIsHoveringClickable] = useState(false);
  const [isHoveringDraggable, setIsHoveringDraggable] = useState(false);

  // State refs for animation loop
  const prevX = useRef(0);
  const prevY = useRef(0);
  const isIdle = useRef(false);
  const idleTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      // Handle idle state
      isIdle.current = false;
      if (idleTimeout.current) clearTimeout(idleTimeout.current);
      idleTimeout.current = setTimeout(() => {
        isIdle.current = true;
        // Find nearest -135 degree (top-left) orientation to avoid spinning backwards
        let cur = targetRotation.get();
        let target = -135;
        while (target - cur > 180) target -= 360;
        while (target - cur < -180) target += 360;
        targetRotation.set(target);
      }, 500);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      const isDraggable = target.closest('[draggable="true"]') || 
                          target.closest('[data-draggable="true"]') ||
                          target.closest('.draggable');
                          
      const isClickable = target.closest('a') || 
                          target.closest('button') ||
                          target.classList.contains('cursor-pointer');
                          
      setIsHoveringDraggable(!!isDraggable);
      setIsHoveringClickable(!!isClickable && !isDraggable);
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    // Initial position to avoid snapping from 0,0
    prevX.current = mouseX.get();
    prevY.current = mouseY.get();

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      if (idleTimeout.current) clearTimeout(idleTimeout.current);
    };
  }, []);

  // Frame loop for rotation calculation
  useAnimationFrame(() => {
    if (isIdle.current) return; // Let it animate to idle angle

    const curX = cursorX.get();
    const curY = cursorY.get();
    const dx = curX - prevX.current;
    const dy = curY - prevY.current;
    
    // Calculate speed
    const speed = Math.sqrt(dx * dx + dy * dy);
    
    if (speed > 1.5) { // Only rotate if moving fast enough to avoid micro-jitters
      const angle = Math.atan2(dy, dx) * (180 / Math.PI);
      
      // Prevent 360 degree snap jitter
      const currentTarget = targetRotation.get();
      let newAngle = angle;
      while (newAngle - currentTarget > 180) newAngle -= 360;
      while (newAngle - currentTarget < -180) newAngle += 360;
      
      targetRotation.set(newAngle);
    }
    
    prevX.current = curX;
    prevY.current = curY;
  });

  if (isTouch) return null;

  return (
    <>
      {/* 3. Fading Trail Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-purple-500/60 dark:bg-purple-400/60 rounded-full pointer-events-none z-[9997]"
        style={{
          x: trailX,
          y: trailY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: isHoveringClickable || isHoveringDraggable ? 0 : 1,
          scale: isHoveringClickable || isHoveringDraggable ? 0 : 1,
        }}
        transition={{ duration: 0.2 }}
      />
      
      {/* Main Cursor Container */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] flex items-center justify-center"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        {/* 2. Soft Blurred Glow / Halo */}
        <motion.div
          className="absolute rounded-full bg-purple-500/30 blur-[18px]"
          animate={{
            width: isHoveringClickable ? 65 : 45,
            height: isHoveringClickable ? 65 : 45,
            opacity: isHoveringDraggable ? 0 : 1,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        />

        {/* 1. Solid Dark Triangle or Hand Icon */}
        <div className="relative flex items-center justify-center">
          {isHoveringDraggable ? (
            <motion.div 
               initial={{ scale: 0.5, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               className="drop-shadow-md text-zinc-900 dark:text-zinc-100 bg-white/50 dark:bg-black/50 backdrop-blur-md p-2 rounded-full border border-white/20"
            >
              <Hand className="w-4 h-4 text-black dark:text-white" />
            </motion.div>
          ) : (
            <motion.div style={{ rotate: rotation }}>
              <svg width="24" height="24" viewBox="0 0 24 24" className="drop-shadow-lg">
                {/* Triangle pointing RIGHT (0 degrees) */}
                <polygon 
                  points="3,3 21,12 3,21 7,12" 
                  fill="#0f172a" 
                  stroke="rgba(255,255,255,0.8)" 
                  strokeWidth="1.5"
                  strokeLinejoin="round" 
                />
              </svg>
            </motion.div>
          )}
        </div>
      </motion.div>
    </>
  );
}
