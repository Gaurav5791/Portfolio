const fs = require('fs');

let file = 'src/index.css';
let content = fs.readFileSync(file, 'utf8');

const theme = `
@theme {
  --font-sans: "Barlow", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Instrument Serif", ui-serif, Georgia, serif;
}
`;

if (!content.includes('--font-sans')) {
  content = content.replace('@import "tailwindcss";', '@import "tailwindcss";\n' + theme);
}

// Add global font-serif to h1, h2
if (!content.includes('h1, h2')) {
  content = content.replace(
    '  body {',
    '  h1, h2 {\n    @apply font-serif font-normal tracking-wide;\n  }\n  body {'
  );
}

// Ensure glass-panel is liquid and subtle
content = content.replace(
  '@apply bg-white/60 dark:bg-black/40 backdrop-blur-xl border border-white/80 dark:border-white/10 shadow-lg dark:shadow-none transition-colors duration-500;',
  '@apply bg-white/40 dark:bg-black/20 backdrop-blur-2xl border border-white/60 dark:border-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] transition-colors duration-500;'
);

fs.writeFileSync(file, content);
