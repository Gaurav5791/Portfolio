const fs = require('fs');

// 1. HeroSection.tsx
let hero = fs.readFileSync('src/components/HeroSection/HeroSection.tsx', 'utf8');
hero = hero.replace(
  /<button onClick=\{\(\) => window\.open\(RESUME_DATA\.resume_url, "_blank"\)\}/,
  '<a href="/assets/resume.pdf" target="_blank" rel="noopener noreferrer"'
);
hero = hero.replace(
  /Resume <Download className="w-4 h-4" \/>\s*<\/button>/,
  'Resume <Download className="w-4 h-4" />\n            </a>'
);
hero = hero.replace(
  /<button key=\{i\} onClick=\{\(\) => window\.open\(href, href\.startsWith\("mailto:"\) \? "_self" : "_blank"\)\} className="(.*?)">\s*<Icon className="w-5 h-5" \/>\s*<\/button>/g,
  '<a key={i} href={href} target={href.startsWith("mailto:") ? "_self" : "_blank"} rel="noopener noreferrer" className="$1">\n                <Icon className="w-5 h-5" />\n              </a>'
);
fs.writeFileSync('src/components/HeroSection/HeroSection.tsx', hero);

// 2. FloatingDock.tsx
let dock = fs.readFileSync('src/components/FloatingDock.tsx', 'utf8');
dock = dock.replace('href: "#"', 'href: "#hero"');
dock = dock.replace('href: "#skills"', 'href: "#about"');
fs.writeFileSync('src/components/FloatingDock.tsx', dock);

// 3. Footer.tsx
let footer = fs.readFileSync('src/components/Footer/Footer.tsx', 'utf8');
footer = footer.replace('href="#"', 'href="#hero"');
fs.writeFileSync('src/components/Footer/Footer.tsx', footer);

