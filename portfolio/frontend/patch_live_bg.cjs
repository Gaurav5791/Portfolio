const fs = require('fs');
let file = 'src/components/LiveBackground.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace('import Galaxy from "./Galaxy";', 'import DotField from "./DotField/DotField";');

const oldGalaxy = `{isDark && (
          <Galaxy 
            mouseRepulsion={true}
            density={1.5}
            glowIntensity={0.5}
            saturation={0.8}
            hueShift={240}
          />
        )}`;

const newDotField = `{isDark && (
          <div style={{ width: '100%', height: '100vh', position: 'relative' }}>
            <DotField
              dotRadius={1.5}
              dotSpacing={14}
              bulgeStrength={67}
              glowRadius={160}
              sparkle={false}
              waveAmplitude={0}
              gradientFrom="rgba(168, 85, 247, 0.35)"
              gradientTo="rgba(180, 151, 207, 0.25)"
              glowColor="#120F17"
            />
          </div>
        )}`;

if (content.includes('import Galaxy')) {
  // If not already patched
  content = content.replace('import Galaxy from "./Galaxy";', 'import DotField from "./DotField/DotField";');
  content = content.replace(/\{isDark && \([\s\S]*?<Galaxy[\s\S]*?\/>\n\s*\)\}/, newDotField);
} else if (content.includes('<Galaxy')) {
    content = content.replace(/\{isDark && \([\s\S]*?<Galaxy[\s\S]*?\/>\n\s*\)\}/, newDotField);
}

fs.writeFileSync(file, content);
