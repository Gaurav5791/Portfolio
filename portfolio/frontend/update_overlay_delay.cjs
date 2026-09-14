const fs = require('fs');

let file = 'src/components/ThemeTransitionOverlay.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(
  "setTimeout(() => {\n        setIsActive(false);\n      }, 600);",
  "setTimeout(() => {\n        setIsActive(false);\n      }, 800);"
);

fs.writeFileSync(file, content);
