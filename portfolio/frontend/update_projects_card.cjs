const fs = require('fs');

let file = 'src/components/ProjectsSection/ProjectsSection.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(
  'import { motion } from "motion/react";',
  'import { motion, useMotionValue, useSpring, useMotionTemplate } from "motion/react";\nimport { useRef } from "react";'
);

const newMagneticProjectCard = `const MagneticProjectCard = ({ project, index, children }: { project: any, index: number, children: React.ReactNode }) => {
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

  return (
    <motion.div 
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform }}
      initial={{ opacity: 0, y: 30 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      viewport={{ once: true }} 
      transition={{ delay: index * 0.1 }} 
      className="group relative rounded-[2rem] overflow-hidden glass-panel cursor-pointer hover:bg-white/80 dark:hover:bg-zinc-900/50 block"
    >
      {children}
    </motion.div>
  );
};`;

content = content.replace(
  'export default function ProjectsSection() {',
  newMagneticProjectCard + '\n\nexport default function ProjectsSection() {'
);

const oldDivStart = `<motion.div key={project.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="group relative rounded-[2rem] overflow-hidden glass-panel cursor-pointer hover:bg-white/80 dark:hover:bg-zinc-900/50 block">`;

content = content.replace(
  oldDivStart,
  '<MagneticProjectCard key={project.name} project={project} index={index}>'
);

content = content.replace(
  oldDivStart,
  '<MagneticProjectCard key={project.name} project={project} index={index}>'
);

content = content.replace(
  oldDivStart,
  '<MagneticProjectCard key={project.name} project={project} index={index}>'
);
content = content.replace(
  oldDivStart,
  '<MagneticProjectCard key={project.name} project={project} index={index}>'
);
content = content.replace(
  oldDivStart,
  '<MagneticProjectCard key={project.name} project={project} index={index}>'
);

// We also need to replace the closing </motion.div> for the cards inside the map.
// Let's just use regex.
content = content.replace(/<\/CardContainer>\s*<\/motion.div>/g, '</CardContainer>\n            </MagneticProjectCard>');

fs.writeFileSync(file, content);
