const fs = require('fs');
let file = 'src/components/HeroSection/HeroSection.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(/import Galaxy from "\.\.\/Galaxy";\n/, '');
content = content.replace(/import NeumorphicBackground from "\.\.\/NeumorphicBackground";\n/, '');
content = content.replace(/className="relative min-h-\[100vh\] flex flex-col pt-24 overflow-hidden bg-white dark:bg-black transition-colors duration-500"/, 'className="relative min-h-[100vh] flex flex-col pt-24 overflow-hidden transition-colors duration-500"');

const bgRegex = /\{\/\* Dynamic Backgrounds based on Theme \*\/\}[\s\S]*?\{\/\* Main Content Area \*\/\}/;
content = content.replace(bgRegex, '{/* Main Content Area */}');

fs.writeFileSync(file, content);
