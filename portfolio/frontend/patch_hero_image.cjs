const fs = require('fs');
let file = 'src/components/HeroSection/HeroSection.tsx';
let content = fs.readFileSync(file, 'utf8');

if (!content.includes('import { generateCardImage }')) {
  content = content.replace('import Lanyard from "../Lanyard/Lanyard";', 'import Lanyard from "../Lanyard/Lanyard";\nimport { generateCardImage } from "../Lanyard/CardImage";');
}

// Replace Lanyard instance
content = content.replace(
  /<Lanyard\s+position=\s*\{\[\s*0\s*,\s*0\s*,\s*20\s*\]\}\s+gravity=\s*\{\[\s*0\s*,\s*-40\s*,\s*0\s*\]\}\s*\/>/g,
  '<Lanyard position={[0, 0, 15]} gravity={[0, -40, 0]} frontImage={generateCardImage()} />'
);

fs.writeFileSync(file, content);
