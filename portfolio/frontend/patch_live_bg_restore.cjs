const fs = require('fs');
let file = 'src/components/LiveBackground.tsx';
let content = fs.readFileSync(file, 'utf8');

// Replace DotField back with Galaxy
content = content.replace('import DotField from "./DotField/DotField";', 'import Galaxy from "./Galaxy";');

const oldDotField = /\{isDark && \([\s\S]*?<DotField[\s\S]*?\/>\n\s*<\/div>\n\s*\)\}/;

const newGalaxy = `{isDark && (
          <Galaxy 
            mouseRepulsion={true}
            density={1.5}
            glowIntensity={0.5}
            saturation={0.8}
            hueShift={240}
          />
        )}`;

content = content.replace(oldDotField, newGalaxy);

fs.writeFileSync(file, content);
