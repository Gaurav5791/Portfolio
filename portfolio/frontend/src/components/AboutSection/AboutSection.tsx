import { motion, useInView } from "motion/react";
import { useRef } from "react";
import CountUp from "react-countup";
import { RESUME_DATA } from "../../lib/data";
import { Code2, Award, FolderGit2, GraduationCap } from "lucide-react";
import TextType from "../TextType";

export default function AboutSection() {
  const stats = [
    { icon: Code2, value: 200, suffix: "+", label: "DSA Problems Solved" },
    { icon: FolderGit2, value: 5, suffix: "+", label: "Full-Stack AI Apps" },
    { icon: Award, value: 10, suffix: "+", label: "Certifications" },
    { icon: GraduationCap, value: 8.45, suffix: "", label: "Current CGPA", decimals: 2 },
  ];

  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="about" className="py-24 px-6 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row gap-16 transition-colors duration-500">
      <div className="flex-1">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold tracking-tight text-black dark:text-zinc-100 transition-colors duration-500"
        >
          <TextType 
            as="span"
            text="The Mind Behind the Code"
            startOnVisible={true}
            typingSpeed={60}
            loop={false}
            showCursor={true}
            cursorClassName="text-indigo-500"
          />
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
          className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg mt-4 transition-colors duration-500"
        >
          {RESUME_DATA.about}
        </motion.p>
      </div>

      <div className="flex-1 grid grid-cols-2 gap-4" ref={ref}>
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="p-6 rounded-2xl glass-panel flex flex-col items-start gap-4 hover:bg-white dark:hover:bg-zinc-900 hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(2,132,199,0.4)] dark:hover:shadow-[0_0_50px_rgba(88,28,135,0.7)] transition-all duration-500"
          >
            <stat.icon className="w-6 h-6 text-indigo-500 dark:text-indigo-400 transition-colors duration-500" />
            <div>
              <div className="text-3xl font-bold text-black dark:text-zinc-100 transition-colors duration-500 flex items-center">
                {inView ? (
                  <CountUp end={stat.value} duration={2} decimals={stat.decimals || 0} />
                ) : (
                  "0"
                )}
                {stat.suffix}
              </div>
              <div className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 font-medium transition-colors duration-500">{stat.label}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
