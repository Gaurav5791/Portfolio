const fs = require('fs');

// 1. Update data.ts
let dataFile = 'src/lib/data.ts';
let data = fs.readFileSync(dataFile, 'utf8');
if (!data.includes('leetcode:')) {
  data = data.replace(
    'linkedin: "https://www.linkedin.com/in/gaurav-kumar-gupta-856596364/",',
    'linkedin: "https://www.linkedin.com/in/gaurav-kumar-gupta-856596364/",\n  leetcode: "https://leetcode.com/u/Gaurav_5791/",'
  );
  fs.writeFileSync(dataFile, data);
}

// 2. Update HeroSection.tsx
let heroFile = 'src/components/HeroSection/HeroSection.tsx';
let hero = fs.readFileSync(heroFile, 'utf8');

// Replace Twitter import with Code2 (if Code2 is already imported, we might need to be careful, but HeroSection probably doesn't have Code2 yet)
if (hero.includes('Twitter')) {
  hero = hero.replace('Twitter', 'Code2');
}

// Replace the Twitter link object with LeetCode
hero = hero.replace(
  '{ Icon: Code2, href: "#" }',
  '{ Icon: Code2, href: RESUME_DATA.leetcode }'
);
// Just in case it wasn't replaced yet because of exact string:
hero = hero.replace(
  '{ Icon: Twitter, href: "#" }',
  '{ Icon: Code2, href: RESUME_DATA.leetcode }'
);

fs.writeFileSync(heroFile, hero);

// 3. Update all shadows for a darker, richer glow
const oldShadow = 'hover:shadow-[0_0_30px_rgba(56,189,248,0.2)] dark:hover:shadow-[0_0_30px_rgba(168,85,247,0.2)]';
const newShadow = 'hover:shadow-[0_0_40px_rgba(2,132,199,0.4)] dark:hover:shadow-[0_0_50px_rgba(88,28,135,0.7)]';

const componentsToUpdate = [
  'src/components/ServicesSection/ServicesSection.tsx',
  'src/components/AboutSection/AboutSection.tsx',
  'src/components/EducationSection/EducationSection.tsx',
  'src/components/ContactSection/ContactSection.tsx'
];

componentsToUpdate.forEach(file => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    content = content.split(oldShadow).join(newShadow);
    fs.writeFileSync(file, content);
  }
});

console.log("Done updating profile links and shadows.");
