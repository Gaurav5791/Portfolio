const fs = require('fs');

function cleanFile(file) {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/const transform = useMotionTemplate`translate3d\(\$\{springX\}px, \$\{springY\}px, 0\)`/g, '');
  content = content.replace(/useMotionTemplate\s*,?\s*/g, '');
  fs.writeFileSync(file, content);
}

cleanFile('src/components/ProjectsSection/ProjectsSection.tsx');
cleanFile('src/components/ServicesSection/ServicesSection.tsx');
cleanFile('src/components/CareerSection/CareerSection.tsx');
cleanFile('src/components/EducationSection/EducationSection.tsx');
