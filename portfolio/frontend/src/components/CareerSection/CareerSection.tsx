import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import TextType from "../TextType";

export default function CareerSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });
  
  // Creates the "drawing" effect of the vertical line
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const journey = [
    {
      period: "04 June 2026 - 08 July 2026",
      title: "Summer Training in Data Science",
      subtitle: "CGC University",
      description: "Completed intensive summer training program focused on applied data science, analytical modeling, and machine learning principles.",
    },
    {
      period: "2024 - Present",
      title: "Academic Projects & Practical Experience",
      subtitle: "AI & Full-Stack Development",
      description: "Developed 3+ AI and full-stack applications using Python, Flask, Java, Spring Boot, SQL, and REST APIs. Built computer vision applications using OpenCV and MediaPipe with real-time gesture recognition (~20–30 FPS). Solved 200+ DSA problems across LeetCode, HackerRank, and CodeChef.",
    },
    {
      period: "2024 - 2028",
      title: "B.Tech in AI & Data Science",
      subtitle: "CGC University",
      description: "Currently pursuing a Bachelor of Technology, focusing on machine learning, data science, and software engineering principles. Current CGPA: 8.53.",
    }
  ];

  return (
    <section id="career" className="py-24 px-6 md:px-12 max-w-5xl mx-auto flex flex-col items-center transition-colors duration-500">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-black dark:text-zinc-100 transition-colors duration-500">
          <TextType 
            as="span"
            text="Career Journey"
            startOnVisible={true}
            typingSpeed={60}
            loop={false}
            showCursor={true}
            cursorClassName="text-purple-500"
          />
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 mt-4 transition-colors duration-500">An evolving path of learning, innovation, and impact.</p>
      </motion.div>

      <div ref={containerRef} className="relative border-l-2 border-zinc-200 dark:border-zinc-800/50 pl-8 ml-4 md:ml-0 md:pl-0 md:border-l-0 w-full transition-colors duration-500">
        
        {/* Desktop Center Line Track */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-zinc-200 dark:bg-zinc-800/50 -translate-x-1/2 transition-colors duration-500" />
        
        {/* Animated Glowing Fill Line */}
        <motion.div 
          style={{ height }}
          className="hidden md:block absolute left-1/2 top-0 w-[4px] bg-gradient-to-b from-purple-500 via-indigo-500 to-cyan-500 -translate-x-1/2 shadow-[0_0_15px_rgba(168,85,247,0.5)] z-0 rounded-full" 
        />

        {journey.map((item, i) => (
          <div key={i} className={`relative flex flex-col md:flex-row gap-8 md:gap-32 mb-20 items-center ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
            
            {/* Dot */}
            <div className="absolute left-[-42.5px] md:left-1/2 top-0 md:top-1/2 md:-translate-y-1/2 md:-translate-x-1/2 w-5 h-5 rounded-full bg-zinc-200 dark:bg-zinc-800 border-[3px] border-white dark:border-black z-10 flex items-center justify-center transition-colors duration-500">
              <motion.div 
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ 
                  scale: 1, 
                  opacity: 1,
                  boxShadow: "0 0 15px rgba(168, 85, 247, 0.8)"
                }}
                viewport={{ once: true, margin: "-40% 0px -40% 0px" }}
                transition={{ 
                  scale: { duration: 0.4 },
                  opacity: { duration: 0.4 },
                  boxShadow: { duration: 0.5, delay: 0.4 }
                }}
                className="w-full h-full rounded-full bg-gradient-to-br from-purple-500 to-cyan-500"
              />
            </div>
            
            {/* Content */}
            <motion.div 
              initial={{ opacity: 0, x: i % 2 === 0 ? 50 : -50, boxShadow: "0 0 0px rgba(168, 85, 247, 0), inset 0 0 0 0px rgba(168, 85, 247, 0)" }} whileInView={{ opacity: 1, x: 0, boxShadow: "0 0 15px rgba(168, 85, 247, 0.6), inset 0 0 0 1px rgba(168, 85, 247, 0.6)" }} viewport={{ once: true, margin: "-40% 0px -40% 0px" }} transition={{ duration: 0.6, boxShadow: { duration: 0.8, delay: 0.2 } }}
              className={`flex-1 w-full p-8 rounded-3xl glass-panel ${i % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}
            >
              <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800/50 text-xs font-semibold text-zinc-600 dark:text-zinc-300 mb-4 transition-colors duration-500 ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                {item.period}
              </div>
              <h3 className="text-2xl font-bold text-black dark:text-zinc-100 mb-1 transition-colors duration-500">{item.title}</h3>
              <div className="text-purple-600 dark:text-purple-400 font-medium mb-4 transition-colors duration-500">{item.subtitle}</div>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm transition-colors duration-500">{item.description}</p>
            </motion.div>
            
            {/* Empty Space for layout */}
            <div className="hidden md:block flex-1" />
          </div>
        ))}
      </div>
    </section>
  );
}
