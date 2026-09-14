const fs = require('fs');

let file = 'src/components/Cubes.css';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(
  'aspect-ratio: 1 / 1;',
  '/* aspect-ratio: 1 / 1; removed so cubes fill the grid cell perfectly */'
);

// We need to fix the front/back/top/bottom faces to rely on percentages rather than just translation.
// Wait, if it's rectangular, rotation will make the faces not match up seamlessly. 
// A rectangular prism in 3D needs different transforms for different faces.
// The default component assumes it's a cube (aspect-ratio: 1/1).

fs.writeFileSync(file, content);
