const fs = require('fs');
let data = fs.readFileSync('src/components/AboutSection/AboutSection.tsx', 'utf8');

// Rename Passionate about Intelligent Systems
data = data.replace('Passionate about <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-cyan-500 dark:from-indigo-400 dark:to-cyan-400">Intelligent Systems</span>', 'The Mind <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-cyan-500 dark:from-indigo-400 dark:to-cyan-400">Behind the Code</span>');

data = data.replace(
  'p-6 rounded-2xl glass-panel flex flex-col items-start gap-4 hover:bg-white/80 dark:hover:bg-zinc-900/50 transition-colors duration-500',
  'p-6 rounded-2xl glass-panel flex flex-col items-start gap-4 hover:bg-white dark:hover:bg-zinc-900 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(56,189,248,0.2)] dark:hover:shadow-[0_0_30px_rgba(168,85,247,0.2)] transition-all duration-500'
);

fs.writeFileSync('src/components/AboutSection/AboutSection.tsx', data);
