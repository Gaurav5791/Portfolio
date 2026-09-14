const fs = require('fs');
let data = fs.readFileSync('src/components/HeroSection/HeroSection.tsx', 'utf8');

// Replace Resume <a> with <button onClick>
data = data.replace(
  '<a href={RESUME_DATA.resume_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center whitespace-nowrap rounded-full px-7 h-12 bg-white dark:bg-zinc-950/50 backdrop-blur-lg text-black dark:text-zinc-50 font-semibold gap-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all hover:-translate-y-1 border border-zinc-200 dark:border-zinc-800">\n              Resume <Download className="w-4 h-4" />\n            </a>',
  '<button onClick={() => window.open(RESUME_DATA.resume_url, "_blank")} className="inline-flex items-center justify-center whitespace-nowrap rounded-full px-7 h-12 bg-white dark:bg-zinc-950/50 backdrop-blur-lg text-black dark:text-zinc-50 font-semibold gap-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all hover:-translate-y-1 border border-zinc-200 dark:border-zinc-800">\n              Resume <Download className="w-4 h-4" />\n            </button>'
);

// Replace Social Links <a> with <button onClick>
data = data.replace(
  '<a key={i} href={href} target="_blank" rel="noopener noreferrer" className="text-zinc-400 dark:text-zinc-500 hover:text-black dark:hover:text-white transition-colors hover:-translate-y-1 transform duration-200">\n                <Icon className="w-5 h-5" />\n              </a>',
  '<button key={i} onClick={() => window.open(href, href.startsWith("mailto:") ? "_self" : "_blank")} className="text-zinc-400 dark:text-zinc-500 hover:text-black dark:hover:text-white transition-colors hover:-translate-y-1 transform duration-200">\n                <Icon className="w-5 h-5" />\n              </button>'
);

fs.writeFileSync('src/components/HeroSection/HeroSection.tsx', data);
