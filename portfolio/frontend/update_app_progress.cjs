const fs = require('fs');

let file = 'src/App.tsx';
let content = fs.readFileSync(file, 'utf8');

// Insert import
content = content.replace(
  "import ThemeTransitionOverlay from './components/ThemeTransitionOverlay';",
  "import ThemeTransitionOverlay from './components/ThemeTransitionOverlay';\nimport ScrollProgress from './components/ScrollProgress';"
);

// Insert component
content = content.replace(
  '<Header />',
  '<ScrollProgress />\n      <Header />'
);

fs.writeFileSync(file, content);
