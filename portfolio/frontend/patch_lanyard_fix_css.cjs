const fs = require('fs');
let file = 'src/components/Lanyard/Lanyard.css';
let content = fs.readFileSync(file, 'utf8');
content = content.replace('z-index: 50;', 'z-index: 40;');
fs.writeFileSync(file, content);
