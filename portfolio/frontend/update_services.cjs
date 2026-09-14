const fs = require('fs');

let file = 'src/components/ServicesSection/ServicesSection.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(
  'import { motion } from "motion/react";',
  'import { motion, useMotionValue, useSpring, useMotionTemplate } from "motion/react";\nimport { useRef } from "react";'
);

const magneticServiceCard = `const MagneticServiceCard = ({ s, i }: { s: any, i: number }) => {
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
      initial={{ opacity: 0, y: 20 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      viewport={{ once: true }} 
      transition={{ delay: i * 0.1 }} 
      className="group relative p-8 rounded-3xl glass-panel overflow-hidden hover:bg-white dark:hover:bg-zinc-900 transition-colors duration-500 hover:shadow-[0_0_40px_rgba(2,132,199,0.4)] dark:hover:shadow-[0_0_50px_rgba(88,28,135,0.7)]"
    >
      <div className={\`absolute inset-0 bg-gradient-to-br \${s.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none\`} />
      <div className="relative z-10">
        <s.icon className="w-8 h-8 text-zinc-600 dark:text-zinc-300 mb-6 transition-colors duration-500" />
        <h3 className="text-xl font-bold text-black dark:text-zinc-100 mb-3 transition-colors duration-500">{s.title}</h3>
        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed transition-colors duration-500">{s.desc}</p>
      </div>
    </motion.div>
  );
};`;

content = content.replace(
  'export default function ServicesSection() {',
  magneticServiceCard + '\n\nexport default function ServicesSection() {'
);

const oldMap = `{services.map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group relative p-8 rounded-3xl glass-panel overflow-hidden hover:bg-white dark:hover:bg-zinc-900 hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(2,132,199,0.4)] dark:hover:shadow-[0_0_50px_rgba(88,28,135,0.7)] transition-all duration-500">
            <div className={\`absolute inset-0 bg-gradient-to-br \${s.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none\`} />
            <div className="relative z-10">
              <s.icon className="w-8 h-8 text-zinc-600 dark:text-zinc-300 mb-6 transition-colors duration-500" />
              <h3 className="text-xl font-bold text-black dark:text-zinc-100 mb-3 transition-colors duration-500">{s.title}</h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed transition-colors duration-500">{s.desc}</p>
            </div>
          </motion.div>
        ))}`;

content = content.replace(oldMap, '{services.map((s, i) => <MagneticServiceCard key={i} s={s} i={i} />)}');

fs.writeFileSync(file, content);
