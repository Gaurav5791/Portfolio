const fs = require('fs');
let data = fs.readFileSync('src/components/EducationSection/EducationSection.tsx', 'utf8');

// Remove Terminal import and tag
data = data.replace(', Terminal', '');
data = data.replace('<Terminal className="w-8 h-8 text-cyan-500 dark:text-cyan-400 transition-colors duration-500" />', '');

// Add hover to edu cards
data = data.replace(
  'p-8 rounded-3xl relative overflow-hidden group glass-panel hover:bg-white/80 dark:hover:bg-zinc-900/50',
  'p-8 rounded-3xl relative overflow-hidden group glass-panel hover:bg-white dark:hover:bg-zinc-900 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(56,189,248,0.2)] dark:hover:shadow-[0_0_30px_rgba(168,85,247,0.2)] transition-all duration-500'
);

// Add hover to technical arsenal and core competencies
data = data.replace(
  'p-8 rounded-3xl glass-panel',
  'p-8 rounded-3xl glass-panel hover:bg-white dark:hover:bg-zinc-900 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(56,189,248,0.2)] dark:hover:shadow-[0_0_30px_rgba(168,85,247,0.2)] transition-all duration-500'
);
// Do it twice for the two boxes
data = data.replace(
  'p-8 rounded-3xl glass-panel',
  'p-8 rounded-3xl glass-panel hover:bg-white dark:hover:bg-zinc-900 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(56,189,248,0.2)] dark:hover:shadow-[0_0_30px_rgba(168,85,247,0.2)] transition-all duration-500'
);

fs.writeFileSync('src/components/EducationSection/EducationSection.tsx', data);
