const fs = require('fs');
let file = 'src/components/EducationSection/EducationSection.tsx';
let content = fs.readFileSync(file, 'utf8');

const target = `<HoverGlowCard staggerChild={true} glowColor="rgba(16, 185, 129, 0.6)">
            <h3 className="text-sm font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-8 transition-colors duration-500">Technical Arsenal</h3>`;

const replacement = `<HoverGlowCard staggerChild={true} glowColor="rgba(16, 185, 129, 0.6)" className="flex flex-col h-full">
            <h3 className="text-sm font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-8 transition-colors duration-500">Technical Arsenal</h3>`;

content = content.replace(target, replacement);

fs.writeFileSync(file, content);
