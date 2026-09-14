const fs = require('fs');
let file = 'src/components/TechStackSection/TechStackSection.tsx';
let content = `import { RESUME_DATA } from "../../lib/data";

export default function TechStackSection() {
  const allSkills = RESUME_DATA.skills.flatMap(s => s.items);
  
  return (
    <div className="w-full py-8 overflow-hidden flex glass-panel border-x-0 transition-colors duration-500 group">
      <style>{\`
        @keyframes scrollMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: scrollMarquee 40s linear infinite;
        }
        .group:hover .animate-marquee {
          animation-play-state: paused;
        }
      \`}</style>
      
      <div className="flex whitespace-nowrap gap-8 items-center px-4 animate-marquee w-max">
        {[...allSkills, ...allSkills, ...allSkills, ...allSkills, ...allSkills, ...allSkills, ...allSkills, ...allSkills].map((skill, i) => (
          <div key={i} className="flex items-center gap-8">
            <span className="text-zinc-400 dark:text-zinc-700 transition-colors duration-500">✦</span>
            
            <div className="
              px-6 py-3 rounded-full cursor-pointer
              bg-black/5 dark:bg-white/5 
              border border-black/10 dark:border-white/10
              hover:bg-white dark:hover:bg-zinc-900 
              hover:-translate-y-1 hover:scale-105
              hover:shadow-[0_0_30px_rgba(2,132,199,0.4)] dark:hover:shadow-[0_0_40px_rgba(168,85,247,0.6)]
              hover:border-cyan-500/50 dark:hover:border-purple-500/50
              transition-all duration-300
            ">
              <span className="text-sm font-bold tracking-widest text-zinc-700 dark:text-zinc-300 uppercase transition-colors duration-500">
                {skill}
              </span>
            </div>
            
          </div>
        ))}
      </div>
    </div>
  );
}
`
fs.writeFileSync(file, content);
