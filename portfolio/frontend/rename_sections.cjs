const fs = require('fs');

let file = 'src/components/EducationSection/EducationSection.tsx';
let content = fs.readFileSync(file, 'utf8');

// Replace headings
content = content.replace(
  '<h2 className="text-3xl font-bold text-black dark:text-zinc-100 transition-colors duration-500">Expertise & Skills</h2>',
  '<h2 className="text-3xl font-bold text-black dark:text-zinc-100 transition-colors duration-500">Technical Proficiency</h2>'
);

content = content.replace(
  '<h3 className="text-sm font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-8 transition-colors duration-500">Core Competencies</h3>',
  '<h3 className="text-sm font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-8 transition-colors duration-500">Strategic Capabilities</h3>'
);

// Optional: replace comments for clean code
content = content.replace('{/* Expertise & Skills */}', '{/* Technical Proficiency */}');
content = content.replace('{/* Core Competencies */}', '{/* Strategic Capabilities */}');

fs.writeFileSync(file, content);
