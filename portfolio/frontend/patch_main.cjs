const fs = require('fs');
let file = 'src/main.tsx';
let content = fs.readFileSync(file, 'utf8');

const target = "import './index.css';";
const replacement = `import './index.css';

// Suppress specific third-party library deprecation warnings from the console
const originalWarn = console.warn;
console.warn = (...args) => {
  if (args[0] && typeof args[0] === 'string') {
    if (args[0].includes('THREE.Clock:')) return;
    if (args[0].includes('using deprecated parameters for the initialization function')) return;
  }
  originalWarn.apply(console, args);
};`;

content = content.replace(target, replacement);
fs.writeFileSync(file, content);
