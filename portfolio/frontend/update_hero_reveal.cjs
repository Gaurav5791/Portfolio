const fs = require('fs');

let file = 'src/components/HeroSection/HeroSection.tsx';
let content = fs.readFileSync(file, 'utf8');

// Add import
content = content.replace(
  'import HangingIdCard from "../HangingIdCard";',
  'import HangingIdCard from "../HangingIdCard";\nimport { TextReveal } from "./TextReveal";'
);

// Replace static h1 with TextReveal
const oldH1 = `<motion.h1 
            className="text-[2.75rem] leading-[1.1] sm:text-6xl md:text-7xl font-bold tracking-tight text-black dark:text-zinc-50 transition-colors duration-500"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Engineering <br className="hidden sm:block" /> Intelligence.
          </motion.h1>`;

const newH1 = `<div className="text-[2.75rem] leading-[1.1] sm:text-6xl md:text-7xl font-bold tracking-tight text-black dark:text-zinc-50 transition-colors duration-500">
            <TextReveal text="Engineering" delayOffset={0.2} wordMode={false} />
            <TextReveal text="Intelligence." delayOffset={0.5} wordMode={false} />
          </div>`;

content = content.replace(oldH1, newH1);

// Replace sub-paragraph with word reveal
const oldP = `<motion.p 
            className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-lg transition-colors duration-500"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Passionate software engineer specializing in scalable backend architectures and AI-integrated applications.
          </motion.p>`;

const newP = `<div className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-lg transition-colors duration-500">
            <TextReveal text="Passionate software engineer specializing in scalable backend architectures and AI-integrated applications." delayOffset={1.2} wordMode={true} />
          </div>`;

content = content.replace(oldP, newP);

fs.writeFileSync(file, content);
