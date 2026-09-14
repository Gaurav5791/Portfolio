const fs = require('fs');

let heroFile = 'src/components/HeroSection/HeroSection.tsx';
let hero = fs.readFileSync(heroFile, 'utf8');

// Replace the <Button> around "View Work" to include an onClick handler
hero = hero.replace(
  '<Button size="lg" className="rounded-full px-7 h-12 bg-black text-white dark:bg-white dark:text-black font-semibold flex items-center gap-2 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all hover:-translate-y-1">\n              View Work <ArrowRight className="w-4 h-4" />\n            </Button>',
  '<Button size="lg" onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })} className="rounded-full px-7 h-12 bg-black text-white dark:bg-white dark:text-black font-semibold flex items-center gap-2 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all hover:-translate-y-1">\n              View Work <ArrowRight className="w-4 h-4" />\n            </Button>'
);

fs.writeFileSync(heroFile, hero);
