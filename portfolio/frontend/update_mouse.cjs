const fs = require('fs');

let file = 'src/components/LiveBackground.tsx';
let content = fs.readFileSync(file, 'utf8');

// Update Light Mode MagicRings to add followMouse props
content = content.replace(
  'blur={10}\n          />',
  'blur={10}\n            followMouse={true}\n            mouseInfluence={0.1}\n            parallax={0.02}\n          />'
);

// Update Dark Mode MagicRings to add followMouse props
content = content.replace(
  'lineThickness={2}\n          />',
  'lineThickness={2}\n            followMouse={true}\n            mouseInfluence={0.15}\n            parallax={0.03}\n          />'
);

fs.writeFileSync(file, content);
