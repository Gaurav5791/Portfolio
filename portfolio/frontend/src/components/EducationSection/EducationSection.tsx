import { motion } from "motion/react";
import { RESUME_DATA } from "../../lib/data";
import { GraduationCap, Award } from "lucide-react";
import TextType from "../TextType";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from "recharts";


const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-black/80 dark:bg-white/90 backdrop-blur-md text-white dark:text-black px-3 py-2 rounded-lg text-xs font-mono border border-white/10 dark:border-black/10 shadow-xl">
        <p className="font-bold mb-1">{payload[0].payload.subject}</p>
        <p className="opacity-80">Proficiency: {payload[0].value}%</p>
      </div>
    );
  }
  return null;
};

// Unified Framer Motion Hover-Glow Card
const HoverGlowCard = ({ children, delay = 0, className = "", staggerChild = false, glowColor = "rgba(168, 85, 247, 0.8)" }: { children: React.ReactNode, delay?: number, className?: string, staggerChild?: boolean, glowColor?: string }) => {
  const baseVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };
  return (
    <motion.div
      variants={staggerChild ? baseVariants : undefined}
      initial={staggerChild ? undefined : baseVariants.hidden}
      whileInView={staggerChild ? undefined : baseVariants.visible}
      viewport={staggerChild ? undefined : { once: true }}
      whileHover={{ 
        scale: 1.02,
        boxShadow: `0 0 15px ${glowColor}, inset 0 0 0 1px ${glowColor}`,
        transition: { type: "spring", stiffness: 400, damping: 25 }
      }}
      transition={{ duration: 0.5, delay: delay }}
      className={`p-8 rounded-3xl glass-panel relative overflow-hidden group transition-colors duration-500 ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default function EducationSection() {
    const chartData = [
    { subject: 'Python', A: 95, fullMark: 100 },
    { subject: 'Java', A: 85, fullMark: 100 },
    { subject: 'React', A: 80, fullMark: 100 },
    { subject: 'SQL', A: 90, fullMark: 100 },
    { subject: 'C++', A: 85, fullMark: 100 },
    { subject: 'GenAI', A: 75, fullMark: 100 },
  ];

  const skills = [
    { name: "Python / C++", value: 95 },
    { name: "Java / Spring Boot", value: 85 },
    { name: "React / HTML / CSS", value: 80 },
    { name: "SQL / Databases", value: 90 },
  ];

  return (
    <section id="education" className="py-24 px-6 md:px-12 max-w-7xl mx-auto transition-colors duration-500">
      {/* Academic Background */}
      <div className="mb-24">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12 flex items-center gap-4">
          <GraduationCap className="w-8 h-8 text-indigo-500 dark:text-indigo-400 transition-colors duration-500" />
          <div>
            <h2 className="text-3xl font-bold text-black dark:text-zinc-100 transition-colors duration-500">
              <TextType 
            as="span"
                text="Academic Background"
                startOnVisible={true}
                typingSpeed={60}
                loop={false}
                showCursor={true}
                cursorClassName="text-indigo-500"
              />
            </h2>
            <p className="text-zinc-600 dark:text-zinc-500 text-sm mt-1 transition-colors duration-500">Building the theoretical foundation and research methodologies.</p>
          </div>
        </motion.div>
        
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
          className="grid md:grid-cols-2 gap-6"
        >
          {RESUME_DATA.education.map((edu, i) => (
            <HoverGlowCard key={i} staggerChild={true} glowColor={i === 0 ? "rgba(56, 189, 248, 0.6)" : "rgba(168, 85, 247, 0.6)"}>
              <div className="absolute top-0 right-0 p-6 opacity-5 dark:opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform duration-500 text-black dark:text-white pointer-events-none">
                <Award className="w-24 h-24" />
              </div>
              <div className="flex justify-between items-start mb-6 relative z-10">
                <h3 className="text-2xl font-bold text-black dark:text-zinc-100 max-w-[80%] transition-colors duration-500">{edu.degree}</h3>
                <div className="px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-bold border border-indigo-200 dark:border-indigo-500/20 whitespace-nowrap transition-colors duration-500">
                  {edu.score}
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400 mb-8 relative z-10 transition-colors duration-500">
                <span className="text-zinc-900 dark:text-zinc-300 font-medium transition-colors duration-500">{edu.institution}</span>
                <span className="w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700 transition-colors duration-500" />
                <span>{edu.period}</span>
              </div>
              <ul className="space-y-3 relative z-10">
                <li className="flex items-start gap-3 text-sm text-zinc-600 dark:text-zinc-400 transition-colors duration-500">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400 shrink-0 transition-colors duration-500" />
                  Location: {edu.location}
                </li>
              </ul>
            </HoverGlowCard>
          ))}
        </motion.div>
      </div>

      {/* Technical Proficiency */}
      <div id="skills"> 
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12 flex items-center gap-4">
          <div>
            <h2 className="text-3xl font-bold text-black dark:text-zinc-100 transition-colors duration-500">Technical Proficiency</h2>
            <p className="text-zinc-600 dark:text-zinc-500 text-sm mt-1 transition-colors duration-500">Core competencies and technical proficiency.</p>
          </div>
        </motion.div>
        
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
          className="grid md:grid-cols-2 gap-12"
        >
          
          {/* Technical Arsenal */}
          <HoverGlowCard staggerChild={true} glowColor="rgba(16, 185, 129, 0.6)" className="flex flex-col h-full">
            <h3 className="text-sm font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-8 transition-colors duration-500">Technical Arsenal</h3>
            <div className="h-[280px] w-full mt-4 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%" minWidth={10} minHeight={10}>
                <RadarChart cx="50%" cy="50%" outerRadius="75%" data={chartData}>
                  <PolarGrid stroke="rgba(168, 85, 247, 0.2)" />
                  <PolarAngleAxis 
                    dataKey="subject" 
                    tick={{ fill: "currentColor", fontSize: 12, opacity: 0.7 }} 
                    className="text-zinc-600 dark:text-zinc-400"
                  />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Radar 
                    name="Skills" 
                    dataKey="A" 
                    stroke="rgba(168, 85, 247, 0.8)" 
                    fill="url(#colorUv)" 
                    fillOpacity={0.6} 
                  />
                  <defs>
                    <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="rgba(99, 102, 241, 1)" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="rgba(168, 85, 247, 1)" stopOpacity={0.2}/>
                    </linearGradient>
                  </defs>
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-6 mt-8">
              {skills.map((skill, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-zinc-700 dark:text-zinc-200 font-medium transition-colors duration-500">{skill.name}</span>
                    <span className="text-zinc-500 dark:text-zinc-500 font-mono transition-colors duration-500">{skill.value}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-zinc-100 dark:bg-zinc-950 overflow-hidden border border-zinc-200 dark:border-zinc-800/50 transition-colors duration-500">
                    <motion.div 
                      initial={{ width: 0 }} whileInView={{ width: `${skill.value}%` }} viewport={{ once: true }} transition={{ duration: 1, delay: i * 0.1 }}
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 relative"
                    >
                      <div className="absolute right-0 top-0 bottom-0 w-4 bg-white/20 blur-sm" />
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </HoverGlowCard>

          {/* Strategic Capabilities */}
          <HoverGlowCard staggerChild={true} glowColor="rgba(16, 185, 129, 0.6)" className="flex flex-col h-full">
            <h3 className="text-sm font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-8 transition-colors duration-500">Strategic Capabilities</h3>
            <div className="flex flex-wrap gap-3 mb-12">
              {[
                { label: "Problem Solving", color: "text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-400/10 border-amber-200 dark:border-amber-400/20" },
                { label: "Data Structures & Algorithms", color: "text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-400/10 border-purple-200 dark:border-purple-400/20" },
                { label: "REST APIs", color: "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-400/10 border-emerald-200 dark:border-emerald-400/20" },
                { label: "Database Design", color: "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-400/10 border-blue-200 dark:border-blue-400/20" },
                { label: "Computer Vision", color: "text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-400/10 border-rose-200 dark:border-rose-400/20" },
                { label: "Agile Methodologies", color: "text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-400/10 border-cyan-200 dark:border-cyan-400/20" },
                { label: "Machine Learning", color: "text-fuchsia-600 dark:text-fuchsia-400 bg-fuchsia-50 dark:bg-fuchsia-400/10 border-fuchsia-200 dark:border-fuchsia-400/20" },
                { label: "Cloud Computing", color: "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-400/10 border-indigo-200 dark:border-indigo-400/20" },
                { label: "System Architecture", color: "text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-400/10 border-teal-200 dark:border-teal-400/20" },
                { label: "Object-Oriented Design", color: "text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-400/10 border-orange-200 dark:border-orange-400/20" }
              ].map((trait, i) => (
                <motion.div 
                  key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                  className={`px-4 py-2 rounded-full border font-medium text-sm flex items-center gap-2 transition-colors duration-500 ${trait.color}`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
                  {trait.label}
                </motion.div>
              ))}
            </div>
            
            <div className="mt-auto p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800/50 transition-colors duration-500">
              <h4 className="text-black dark:text-zinc-200 font-bold mb-2 transition-colors duration-500">Constant Learner</h4>
              <p className="text-sm text-zinc-600 dark:text-zinc-500 leading-relaxed transition-colors duration-500">
                Continuously evolving with cutting-edge AI frameworks, backend architectures, and modern web design patterns.
              </p>
            </div>
          </HoverGlowCard>

        </motion.div>
      </div>
    </section>
  );
}
