const fs = require('fs');
let data = fs.readFileSync('src/components/HeroSection/HeroSection.tsx', 'utf8');

// Undo the bad button wrap
data = data.replace(
  '<Button asChild size="lg" variant="outline" className="rounded-full px-7 h-12 bg-white dark:bg-zinc-950/50 backdrop-blur-lg text-black dark:text-zinc-50 font-semibold flex items-center gap-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all hover:-translate-y-1 border-zinc-200 dark:border-zinc-800"><a href={RESUME_DATA.resume_url} target="_blank" rel="noopener noreferrer">',
  '<a href={RESUME_DATA.resume_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center whitespace-nowrap rounded-full px-7 h-12 bg-white dark:bg-zinc-950/50 backdrop-blur-lg text-black dark:text-zinc-50 font-semibold gap-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all hover:-translate-y-1 border border-zinc-200 dark:border-zinc-800">'
);
data = data.replace('</a></Button>', '</a>');

// While we are here, fix the skill button he mentioned? Wait, where is the skill button?
// "the skill button here is not working too" - where is it? 
// Let's check floating dock or header maybe?
fs.writeFileSync('src/components/HeroSection/HeroSection.tsx', data);
