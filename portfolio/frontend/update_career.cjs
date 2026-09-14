const fs = require('fs');

let file = 'src/components/CareerSection/CareerSection.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(
  'import { motion, useScroll, useTransform } from "motion/react";',
  'import { motion, useScroll, useTransform, useMotionValue, useSpring, useMotionTemplate } from "motion/react";'
);

const magneticCareerCard = `const MagneticCareerCard = ({ item, i }: { item: any, i: number }) => {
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
      initial={{ opacity: 0, x: i % 2 === 0 ? 50 : -50, boxShadow: "0px 0px 0px 0px rgba(0,0,0,0)" }} 
      whileInView={{ opacity: 1, x: 0, boxShadow: ["0px 0px 0px 0px rgba(0,0,0,0)", "0px 0px 30px 10px rgba(34,211,238,0.2)", "0px 0px 15px 5px rgba(168,85,247,0.1)"] }} 
      viewport={{ once: true, margin: "-40% 0px -40% 0px" }} 
      transition={{ duration: 0.6, boxShadow: { duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.4 } }}
      className={\`flex-1 w-full p-8 rounded-3xl glass-panel \${i % 2 === 0 ? 'md:text-left' : 'md:text-right'} hover:bg-white dark:hover:bg-zinc-900 transition-colors duration-500\`}
    >
      <div className={\`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800/50 text-xs font-semibold text-zinc-600 dark:text-zinc-300 mb-4 transition-colors duration-500 \${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}\`}>
        <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
        {item.period}
      </div>
      <h3 className="text-2xl font-bold text-black dark:text-zinc-100 mb-1 transition-colors duration-500">{item.title}</h3>
      <div className="text-purple-600 dark:text-purple-400 font-medium mb-4 transition-colors duration-500">{item.subtitle}</div>
      <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm transition-colors duration-500">{item.description}</p>
    </motion.div>
  );
};`;

content = content.replace(
  'export default function CareerSection() {',
  magneticCareerCard + '\n\nexport default function CareerSection() {'
);

const oldDivStart = `<motion.div 
              initial={{ opacity: 0, x: i % 2 === 0 ? 50 : -50, boxShadow: "0px 0px 0px 0px rgba(0,0,0,0)" }} whileInView={{ opacity: 1, x: 0, boxShadow: ["0px 0px 0px 0px rgba(0,0,0,0)", "0px 0px 30px 10px rgba(34,211,238,0.2)", "0px 0px 15px 5px rgba(168,85,247,0.1)"] }} viewport={{ once: true, margin: "-40% 0px -40% 0px" }} transition={{ duration: 0.6, boxShadow: { duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.4 } }}
              className={\`flex-1 w-full p-8 rounded-3xl glass-panel \${i % 2 === 0 ? 'md:text-left' : 'md:text-right'}\`}
            >
              <div className={\`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800/50 text-xs font-semibold text-zinc-600 dark:text-zinc-300 mb-4 transition-colors duration-500 \${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}\`}>
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                {item.period}
              </div>
              <h3 className="text-2xl font-bold text-black dark:text-zinc-100 mb-1 transition-colors duration-500">{item.title}</h3>
              <div className="text-purple-600 dark:text-purple-400 font-medium mb-4 transition-colors duration-500">{item.subtitle}</div>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm transition-colors duration-500">{item.description}</p>
            </motion.div>`;

content = content.replace(oldDivStart, '<MagneticCareerCard item={item} i={i} />');

fs.writeFileSync(file, content);
