const fs = require('fs');
let data = fs.readFileSync('src/components/ContactSection/ContactSection.tsx', 'utf8');

// Add hover to the big panel
data = data.replace(
  'p-8 md:p-12 rounded-[3rem] glass-panel transition-colors duration-500',
  'p-8 md:p-12 rounded-[3rem] glass-panel hover:bg-white dark:hover:bg-zinc-900 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(56,189,248,0.2)] dark:hover:shadow-[0_0_30px_rgba(168,85,247,0.2)] transition-all duration-500'
);

fs.writeFileSync('src/components/ContactSection/ContactSection.tsx', data);
