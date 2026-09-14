import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowRight, Download, Github, Linkedin, Mail, Code2 } from "lucide-react";
import TechStackSection from "../TechStackSection/TechStackSection";
import { Button } from "../lightswind/button";
import { Badge } from "../lightswind/badge";
import Lanyard from "../Lanyard/Lanyard";
import { generateCardImage, generateCardBackImage } from "../Lanyard/CardImage";
import { DotPattern } from "../lightswind/dot-pattern";
import { RESUME_DATA } from "../../lib/data";
import TextType from "../TextType";

const LeetCode = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.195 1.823.662l2.697 2.606c.514.515 1.365.497 1.9-.038.535-.536.553-1.387.039-1.901l-2.609-2.636a5.055 5.055 0 0 0-2.415-1.22c-.116-.036-.28-.047-.549-.062l-.071-.004c-2.316-.013-4.512 1.104-5.913 2.508l-4.332 4.363a6.516 6.516 0 0 0-1.782 4.09c-.004.053-.005.107-.005.161 0 1.258.468 2.532 1.355 3.42l4.319 4.38c1.376 1.377 3.25 2.115 5.215 2.115s3.839-.738 5.215-2.115l2.697-2.607c.514-.515.532-1.366.038-1.9-.494-.535-1.345-.553-1.86-.039zM20.811 13.01H10.666c-.702 0-1.27.604-1.27 1.346s.568 1.346 1.27 1.346h10.145c.701 0 1.27-.604 1.27-1.346s-.569-1.346-1.27-1.346z"/>
  </svg>
);


export default function HeroSection() {
  const [isDark, setIsDark] = useState(false);
  useEffect(() => {
    const checkDark = () => setIsDark(document.documentElement.classList.contains("dark"));
    checkDark();
    const observer = new MutationObserver(checkDark);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return (
    <section id="hero" className="relative min-h-[100vh] flex flex-col pt-24 overflow-hidden transition-colors duration-500">
      <Lanyard position={[0, 0, 15]} gravity={[0, -40, 0]} frontImage={generateCardImage()} backImage={generateCardBackImage()} />
      {/* Main Content Area */}
      <div className="relative z-[50] max-w-7xl mx-auto px-6 w-full flex-1 flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20 pb-12 mt-12 md:mt-0 pointer-events-none">
        
        {/* Left Content */}
        <motion.div 
          className="flex-1 flex flex-col items-center md:items-start text-center md:text-left pt-0 relative z-20 pointer-events-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mb-6"
          >
            <Badge variant="outline" size="lg" className="gap-2.5 py-1.5 px-4 bg-zinc-50 dark:bg-zinc-950/50 backdrop-blur-lg border-zinc-200 dark:border-zinc-800">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400">Available for work</span>
            </Badge>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mb-4 text-center md:text-left w-full flex flex-col items-center md:items-start"
          >
            <div className="w-full">
              {/* Light Mode Gradient */}
              <div className="dark:hidden text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold pb-2 tracking-tight">
                <TextType 
                  as="h1"
                  text={["Hi, I'm Gaurav Kumar Gupta", "I build AI Systems", "I build Web Apps"]}
                  typingSpeed={80}
                  deletingSpeed={40}
                  pauseDuration={2000}
                  showCursor={true}
                  cursorCharacter="|"
                  className="bg-gradient-to-r from-blue-600 via-violet-600 to-purple-600 bg-clip-text text-transparent"
                  cursorClassName="text-blue-600"
                />
              </div>
              
              {/* Dark Mode Gradient */}
              <div className="hidden dark:block text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold pb-2 tracking-tight">
                <TextType 
                  as="h1"
                  text={["Hi, I'm Gaurav Kumar Gupta", "I build AI Systems", "I build Web Apps"]}
                  typingSpeed={80}
                  deletingSpeed={40}
                  pauseDuration={2000}
                  showCursor={true}
                  cursorCharacter="|"
                  className="bg-gradient-to-r from-yellow-400 via-emerald-400 to-cyan-400 bg-clip-text text-transparent"
                  cursorClassName="text-emerald-400"
                />
              </div>
            </div>
          </motion.div>

          <motion.p 
            className="text-base md:text-xl text-zinc-600 dark:text-zinc-400 max-w-xl mb-8 leading-relaxed w-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            I build exceptional and accessible digital experiences. Specialized in crafting premium web applications with elegant design systems.
          </motion.p>

          <motion.div 
            className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-10 w-full md:w-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Button size="lg" onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })} className="rounded-full px-7 h-12 bg-black text-white dark:bg-white dark:text-black font-semibold flex items-center gap-2 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all hover:-translate-y-1">
              View Work <ArrowRight className="w-4 h-4" />
            </Button>
            <a href={RESUME_DATA.resume_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center whitespace-nowrap rounded-full px-7 h-12 bg-white dark:bg-zinc-950/50 backdrop-blur-lg text-black dark:text-zinc-50 font-semibold gap-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all hover:-translate-y-1 border border-zinc-200 dark:border-zinc-800">
              Resume <Download className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div 
            className="flex items-center gap-5 justify-center md:justify-start w-full md:w-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            {[
              { Icon: LeetCode, href: RESUME_DATA.leetcode },
              { Icon: Github, href: `https://github.com/${RESUME_DATA.github}` },
              { Icon: Linkedin, href: RESUME_DATA.linkedin },
              { Icon: Mail, href: `mailto:${RESUME_DATA.email}` }
            ].map(({ Icon, href }, i) => (
              <a key={i} href={href} target={href.startsWith("mailto:") ? "_self" : "_blank"} rel="noopener noreferrer" className="text-zinc-400 dark:text-zinc-500 hover:text-black dark:hover:text-white transition-colors hover:-translate-y-1 transform duration-200">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Content - Visual Hanging ID Card */}
        <motion.div 
          className="flex-1 w-full max-w-md relative flex justify-center items-center py-2 pointer-events-none"
          initial={{ opacity: 0, y: -20, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
                    {/* Empty spacer for flex layout */}
        </motion.div>

      </div>

      {/* Marquee appended natively to the bottom to span Full Width */}
      <div className="w-full relative z-10 mt-auto border-t border-zinc-200 dark:border-zinc-900 bg-white/50 dark:bg-black/50 backdrop-blur-md transition-colors duration-500">
        <TechStackSection />
      </div>
    </section>
  );
}
