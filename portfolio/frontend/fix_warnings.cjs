const fs = require('fs');

let file = 'src/components/EducationSection/EducationSection.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(
  'backgroundColor: "var(--glass-bg, transparent)"',
  'backgroundColor: "rgba(0, 0, 0, 0)"'
);

content = content.replace(
  'borderColor: "var(--glass-border, transparent)"',
  'borderColor: "rgba(0, 0, 0, 0)"'
);

// We should also set standard animate block so it has a valid rest state.
content = content.replace(
  'whileInView={{ opacity: 1, y: 0 }}',
  'whileInView={{ opacity: 1, y: 0, backgroundColor: "rgba(0, 0, 0, 0)", borderColor: "rgba(0, 0, 0, 0)", boxShadow: "0px 0px 0px rgba(0,0,0,0)" }}'
);

fs.writeFileSync(file, content);
