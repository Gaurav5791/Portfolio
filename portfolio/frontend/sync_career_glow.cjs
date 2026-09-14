const fs = require('fs');
let file = 'src/components/CareerSection/CareerSection.tsx';
let content = fs.readFileSync(file, 'utf8');

// The request asks for the card to light up synchronously with the dot as the user scrolls past.
// Currently it repeats infinitely: `boxShadow: { duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }`
// We need to change that. Also need to sync with the scroll position. We can tie it to whileInView for a simple synchronized effect without complex useTransform mapping per element.

content = content.replace(
  /boxShadow: \{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0\.4 \} \}\}/,
  'boxShadow: { duration: 0.8, delay: 0.2 } }}'
);

content = content.replace(
  /boxShadow: \["0px 0px 10px 0px rgba\(168,85,247,0\.5\)", "0px 0px 20px 5px rgba\(34,211,238,0\.8\)", "0px 0px 10px 0px rgba\(168,85,247,0\.5\)"\]/,
  'boxShadow: "0 0 15px rgba(168, 85, 247, 0.8)"'
);

fs.writeFileSync(file, content);
