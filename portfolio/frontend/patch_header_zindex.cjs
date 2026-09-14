const fs = require('fs');
let file = 'src/components/Header/Header.tsx';
let content = fs.readFileSync(file, 'utf8');
content = content.replace('z-50', 'z-[100]');
fs.writeFileSync(file, content);
