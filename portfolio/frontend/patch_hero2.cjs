const fs = require('fs');
let file = 'src/components/HeroSection/HeroSection.tsx';
let content = fs.readFileSync(file, 'utf8');

const target = `<a href="https://drive.google.com/file/d/1SclCKpfJOhgYpx94GtUtvwrxJ_STH3D7/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center whitespace-nowrap rounded-full px-7 h-12 bg-white dark:bg-zinc-950/50 backdrop-blur-lg text-black dark:text-zinc-50 font-semibold gap-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all hover:-translate-y-1 border border-zinc-200 dark:border-zinc-800">`;
const replacement = `<a href={RESUME_DATA.resume_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center whitespace-nowrap rounded-full px-7 h-12 bg-white dark:bg-zinc-950/50 backdrop-blur-lg text-black dark:text-zinc-50 font-semibold gap-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all hover:-translate-y-1 border border-zinc-200 dark:border-zinc-800">`;
content = content.replace(target, replacement);

fs.writeFileSync(file, content);
