const fs = require('fs');

let file = 'src/components/ThemeTransitionOverlay.tsx';
let content = fs.readFileSync(file, 'utf8');

// Change z-index and color opacity
content = content.replace(
  "className={`fixed inset-0 z-[9999] pointer-events-none backdrop-blur-3xl ${",
  "className={`fixed inset-0 z-[-40] pointer-events-none ${"
);

content = content.replace(
  "nextIsDark ? 'bg-[#050505]/80' : 'bg-zinc-50/80'",
  "nextIsDark ? 'bg-[#050505]' : 'bg-zinc-50'"
);

fs.writeFileSync(file, content);
