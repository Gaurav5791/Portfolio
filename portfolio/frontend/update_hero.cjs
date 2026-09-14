const fs = require('fs');
let data = fs.readFileSync('src/components/HeroSection/HeroSection.tsx', 'utf8');

// Fix Resume Button
data = data.replace(
  '<Button size="lg" variant="outline" className="rounded-full px-7 h-12 bg-white dark:bg-zinc-950/50 backdrop-blur-lg text-black dark:text-zinc-50 font-semibold flex items-center gap-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all hover:-translate-y-1 border-zinc-200 dark:border-zinc-800">',
  '<Button asChild size="lg" variant="outline" className="rounded-full px-7 h-12 bg-white dark:bg-zinc-950/50 backdrop-blur-lg text-black dark:text-zinc-50 font-semibold flex items-center gap-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all hover:-translate-y-1 border-zinc-200 dark:border-zinc-800"><a href={RESUME_DATA.resume_url} target="_blank" rel="noopener noreferrer">'
);

data = data.replace(
  'Resume <Download className="w-4 h-4" />\n            </Button>',
  'Resume <Download className="w-4 h-4" />\n            </a></Button>'
);

// Fix social links
data = data.replace('{ Icon: Linkedin, href: "#" }', '{ Icon: Linkedin, href: RESUME_DATA.linkedin }');

fs.writeFileSync('src/components/HeroSection/HeroSection.tsx', data);
