const fs = require('fs');

let file = 'src/components/Cubes.css';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(
  'opacity: 1;',
  'opacity: 1;\n  transition: background 1s ease-in-out, border 1s ease-in-out;'
);

fs.writeFileSync(file, content);
