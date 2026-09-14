const fs = require('fs');
const files = [
  'src/components/EducationSection/EducationSection.tsx',
  'src/components/ServicesSection/ServicesSection.tsx',
  'src/components/AboutSection/AboutSection.tsx',
  'src/components/CareerSection/CareerSection.tsx',
  'src/components/ProjectsSection/ProjectsSection.tsx'
];

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/<TextType \n/g, '<TextType \n            as="span"\n');
  content = content.replace(/<TextType\n/g, '<TextType\n            as="span"\n');
  content = content.replace(/<TextType \r\n/g, '<TextType \n            as="span"\n');
  
  // Alternative replacement if the exact string matching misses it
  content = content.replace(/<TextType\s+text=/g, '<TextType as="span" text=');
  fs.writeFileSync(file, content);
});
