const fs = require('fs');
let file = 'src/components/Lanyard/Lanyard.tsx';
let content = fs.readFileSync(file, 'utf8');

// Change `<group position={[0, 4, 0]}>` to `<group position={[isMobile ? 0 : 1.5, 4, 0]}>`
// Note: `isMobile` is passed into `Band` as a prop.
content = content.replace(
  /<group position=\{\[0, 4, 0\]\}>/,
  '<group position={[isMobile ? 0 : 1.8, 4, 0]}>'
);

fs.writeFileSync(file, content);
