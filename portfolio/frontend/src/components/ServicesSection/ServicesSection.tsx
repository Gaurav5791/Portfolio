import { motion } from "motion/react";
import { BrainCircuit, Server, Code, Database } from "lucide-react";
import TextType from "../TextType";

export default function ServicesSection() {
  const services = [
    {
      title: "AI & Machine Learning",
      desc: "Developing intelligent models, computer vision applications, and NLP-driven recommendation engines.",
      icon: BrainCircuit,
      color: "from-purple-500/20", glowColor: "rgba(168, 85, 247, 0.6)"
    },
    {
      title: "Full-Stack Development",
      desc: "End-to-end web applications built with modern frameworks and highly scalable backend architectures.",
      icon: Server,
      color: "from-cyan-500/20", glowColor: "rgba(6, 182, 212, 0.6)"
    },
    {
      title: "Systems Architecture",
      desc: "Designing robust database schemas, REST APIs, and efficient backend request handling.",
      icon: Database,
      color: "from-indigo-500/20", glowColor: "rgba(99, 102, 241, 0.6)"
    },
    {
      title: "Problem Solving",
      desc: "Tackling complex algorithmic challenges and optimizing data structures for performance.",
      icon: Code,
      color: "from-emerald-500/20", glowColor: "rgba(16, 185, 129, 0.6)"
    }
  ];

  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto transition-colors duration-500">
      <div className="mb-16 text-center md:text-left">
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-5xl font-bold tracking-tight text-black dark:text-zinc-100 transition-colors duration-500">
          <TextType 
            as="span"
            text="What I Do"
            startOnVisible={true}
            typingSpeed={60}
            loop={false}
            showCursor={true}
            cursorClassName="text-cyan-500"
          />
        </motion.h2>
        <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-zinc-600 dark:text-zinc-400 mt-4 max-w-2xl transition-colors duration-500">
          Delivering comprehensive digital solutions that cover the entire lifecycle of software engineering.
        </motion.p>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {services.map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, type: "spring", stiffness: 400, damping: 25 }} whileHover={{ scale: 1.02, boxShadow: `0 0 15px ${s.glowColor}, inset 0 0 0 1px ${s.glowColor}` }} className="group relative p-8 rounded-3xl glass-panel overflow-hidden transition-all duration-500">
            <div className={`absolute inset-0 bg-gradient-to-br ${s.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />
            <div className="relative z-10">
              <s.icon className="w-8 h-8 text-zinc-600 dark:text-zinc-300 mb-6 transition-colors duration-500" />
              <h3 className="text-xl font-bold text-black dark:text-zinc-100 mb-3 transition-colors duration-500">{s.title}</h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed transition-colors duration-500">{s.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}