const fs = require('fs');

let file = 'src/App.tsx';
let content = fs.readFileSync(file, 'utf8');

// Insert import
content = content.replace(
  "import LiveBackground from './components/LiveBackground';",
  "import LiveBackground from './components/LiveBackground';\nimport ThemeTransitionOverlay from './components/ThemeTransitionOverlay';"
);

// Insert component
content = content.replace(
  '<LiveBackground />',
  '<ThemeTransitionOverlay />\n      <LiveBackground />'
);

fs.writeFileSync(file, content);
