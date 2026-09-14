const fs = require('fs');

let file = 'src/components/EducationSection/EducationSection.tsx';
let content = fs.readFileSync(file, 'utf8');

// We need to add useMotionValue, useSpring, useMotionTemplate imports
content = content.replace(
  'import { motion } from "motion/react";',
  'import { motion, useMotionValue, useSpring, useMotionTemplate } from "motion/react";\nimport { useRef } from "react";'
);

const newHoverGlowCard = `const HoverGlowCard = ({ children, delay = 0, className = "", staggerChild = false }: { children: React.ReactNode, delay?: number, className?: string, staggerChild?: boolean }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 300, mass: 0.5 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);
  const transform = useMotionTemplate\`translate3d(\${springX}px, \${springY}px, 0)\`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.04);
    y.set((e.clientY - centerY) * 0.04);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const baseVariants = {
    hidden: { opacity: 0, y: 20, backgroundColor: "rgba(0, 0, 0, 0)", borderColor: "rgba(0, 0, 0, 0)", boxShadow: "0px 0px 0px rgba(0,0,0,0)" },
    visible: { opacity: 1, y: 0, backgroundColor: "rgba(0, 0, 0, 0)", borderColor: "rgba(0, 0, 0, 0)", boxShadow: "0px 0px 0px rgba(0,0,0,0)", transition: { duration: 0.5 } }
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform }}
      variants={staggerChild ? baseVariants : undefined}
      initial={staggerChild ? undefined : baseVariants.hidden}
      whileInView={staggerChild ? undefined : baseVariants.visible}
      viewport={staggerChild ? undefined : { once: true }}
      whileHover={{ 
        backgroundColor: "var(--hg-bg)",
        borderColor: "var(--hg-border)",
        boxShadow: "var(--hg-shadow)",
        transition: { duration: 0.2 }
      }}
      transition={{ duration: 0.5, delay: delay }}
      className={\`theme-glow p-8 rounded-3xl glass-panel relative overflow-hidden group border border-transparent transition-none \${className}\`}
    >
      {children}
    </motion.div>
  );
};`;

// replace old HoverGlowCard definition
content = content.replace(/const HoverGlowCard = \([\s\S]*?return \([\s\S]*?<\/motion.div>\s*\);\s*};/m, newHoverGlowCard);

fs.writeFileSync(file, content);
