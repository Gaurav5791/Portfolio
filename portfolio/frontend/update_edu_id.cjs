const fs = require('fs');
let data = fs.readFileSync('src/components/EducationSection/EducationSection.tsx', 'utf8');

data = data.replace(
  '{/* Expertise & Skills */}\n      <div>',
  '{/* Expertise & Skills */}\n      <div id="skills">'
);

fs.writeFileSync('src/components/EducationSection/EducationSection.tsx', data);
