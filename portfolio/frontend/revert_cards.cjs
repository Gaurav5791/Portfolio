const fs = require('fs');

// 1. ProjectsSection
let projFile = 'src/components/ProjectsSection/ProjectsSection.tsx';
let projContent = fs.readFileSync(projFile, 'utf8');
projContent = projContent.replace(/import \{ motion.*\} from "motion\/react";\nimport \{ useRef \} from "react";/, 'import { motion } from "motion/react";\nimport { ArrowUpRight } from "lucide-react";');
projContent = projContent.replace(/const MagneticProjectCard =[\s\S]*?export default function ProjectsSection/m, 'export default function ProjectsSection');
projContent = projContent.replace(/<MagneticProjectCard key=\{project\.name\} project=\{project\} index=\{index\}>[\s\S]*?<CardContainer/gm, '<motion.div key={project.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="group relative rounded-[2rem] overflow-hidden glass-panel cursor-pointer hover:bg-white/80 dark:hover:bg-zinc-900/50 block">\n              <CardContainer');
projContent = projContent.replace(/<\/CardContainer>\n\s*<\/MagneticProjectCard>/g, '</CardContainer>\n            </motion.div>');
fs.writeFileSync(projFile, projContent);

// 2. ServicesSection
let servFile = 'src/components/ServicesSection/ServicesSection.tsx';
let servContent = fs.readFileSync(servFile, 'utf8');
servContent = servContent.replace(/import \{ motion.*\} from "motion\/react";\nimport \{ useRef \} from "react";/, 'import { motion } from "motion/react";');
servContent = servContent.replace(/const MagneticServiceCard =[\s\S]*?export default function ServicesSection/m, 'export default function ServicesSection');
servContent = servContent.replace(/\{services\.map\(\(s, i\) => <MagneticServiceCard key=\{i\} s=\{s\} i=\{i\} \/>\)\}/, `{services.map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group relative p-8 rounded-3xl glass-panel overflow-hidden hover:bg-white dark:hover:bg-zinc-900 hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(2,132,199,0.4)] dark:hover:shadow-[0_0_50px_rgba(88,28,135,0.7)] transition-all duration-500">
            <div className={\`absolute inset-0 bg-gradient-to-br \${s.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none\`} />
            <div className="relative z-10">
              <s.icon className="w-8 h-8 text-zinc-600 dark:text-zinc-300 mb-6 transition-colors duration-500" />
              <h3 className="text-xl font-bold text-black dark:text-zinc-100 mb-3 transition-colors duration-500">{s.title}</h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed transition-colors duration-500">{s.desc}</p>
            </div>
          </motion.div>
        ))}`);
fs.writeFileSync(servFile, servContent);

// 3. CareerSection
let carFile = 'src/components/CareerSection/CareerSection.tsx';
let carContent = fs.readFileSync(carFile, 'utf8');
carContent = carContent.replace(/import \{ motion, useScroll, useTransform.*\} from "motion\/react";/, 'import { motion, useScroll, useTransform } from "motion/react";');
carContent = carContent.replace(/const MagneticCareerCard =[\s\S]*?export default function CareerSection/m, 'export default function CareerSection');
carContent = carContent.replace(/<MagneticCareerCard item=\{item\} i=\{i\} \/>/g, `<motion.div 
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
            </motion.div>`);
fs.writeFileSync(carFile, carContent);

// 4. EducationSection
let eduFile = 'src/components/EducationSection/EducationSection.tsx';
let eduContent = fs.readFileSync(eduFile, 'utf8');
eduContent = eduContent.replace(/import \{ motion.*\} from "motion\/react";\nimport \{ useRef \} from "react";/, 'import { motion } from "motion/react";');
const oldHoverGlowCard = `const HoverGlowCard = ({ children, delay = 0, className = "", staggerChild = false }: { children: React.ReactNode, delay?: number, className?: string, staggerChild?: boolean }) => {
  const baseVariants = {
    hidden: { opacity: 0, y: 20, backgroundColor: "rgba(0, 0, 0, 0)", borderColor: "rgba(0, 0, 0, 0)", boxShadow: "0px 0px 0px rgba(0,0,0,0)" },
    visible: { opacity: 1, y: 0, backgroundColor: "rgba(0, 0, 0, 0)", borderColor: "rgba(0, 0, 0, 0)", boxShadow: "0px 0px 0px rgba(0,0,0,0)", transition: { duration: 0.5 } }
  };
  return (
    <motion.div
      variants={staggerChild ? baseVariants : undefined}
      initial={staggerChild ? undefined : baseVariants.hidden}
      whileInView={staggerChild ? undefined : baseVariants.visible}
      viewport={staggerChild ? undefined : { once: true }}
      whileHover={{ 
        y: -8, 
        backgroundColor: "var(--hg-bg)",
        borderColor: "var(--hg-border)",
        boxShadow: "var(--hg-shadow)",
        transition: { type: "spring", stiffness: 300, damping: 20 }
      }}
      transition={{ duration: 0.5, delay: delay }}
      className={\`theme-glow p-8 rounded-3xl glass-panel relative overflow-hidden group border border-transparent transition-none \${className}\`}
    >
      {children}
    </motion.div>
  );
};`;
eduContent = eduContent.replace(/const HoverGlowCard = [\s\S]*?export default function EducationSection/m, oldHoverGlowCard + '\n\nexport default function EducationSection');
fs.writeFileSync(eduFile, eduContent);

