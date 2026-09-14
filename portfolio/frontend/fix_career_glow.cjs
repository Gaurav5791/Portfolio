const fs = require('fs');
let file = 'src/components/CareerSection/CareerSection.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(
  /boxShadow: \["0px 0px 0px 0px rgba\(0,0,0,0\)", "0px 0px 30px 10px rgba\(34,211,238,0\.2\)", "0px 0px 15px 5px rgba\(168,85,247,0\.1\)"\] \}\}/,
  'boxShadow: "0 0 15px rgba(168, 85, 247, 0.6), inset 0 0 0 1px rgba(168, 85, 247, 0.6)" }}'
);
content = content.replace(
  /boxShadow: \{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0\.4 \}/,
  'boxShadow: { duration: 0.5, delay: 0.4 }'
);
content = content.replace(
  /initial=\{\{ opacity: 0, x: i % 2 === 0 \? 50 : -50, boxShadow: "0px 0px 0px 0px rgba\(0,0,0,0\)" \}\}/,
  'initial={{ opacity: 0, x: i % 2 === 0 ? 50 : -50, boxShadow: "0 0 0px rgba(168, 85, 247, 0), inset 0 0 0 0px rgba(168, 85, 247, 0)" }}'
);

fs.writeFileSync(file, content);
