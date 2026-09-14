const fs = require('fs');

let file = 'src/components/LiveBackground.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(
  'import LaserFlow from "./LaserFlow";',
  'import Cubes from "./Cubes";'
);
// Also remove MagicRings if it's there
content = content.replace(
  'import MagicRings from "./MagicRings";\n',
  ''
);

const oldLaserFlow = `<LaserFlow 
          color={isDark ? "#8b5cf6" : "#0ea5e9"} 
          backgroundColor={isDark ? "#050505" : "#fafafa"}
          horizontalBeamOffset={0.5}
          verticalBeamOffset={0.0}
          wispDensity={1.2}
          fogIntensity={0.5}
          flowSpeed={0.2}
        />`;

const newCubes = `<Cubes 
          gridSize={12}
          maxAngle={60}
          radius={4}
          borderStyle={isDark ? "1px dashed rgba(139, 92, 246, 0.4)" : "1px dashed rgba(14, 165, 233, 0.4)"}
          faceColor={isDark ? "#050505" : "#fafafa"}
          rippleColor={isDark ? "rgba(139, 92, 246, 0.8)" : "rgba(14, 165, 233, 0.8)"}
          rippleSpeed={1.5}
          autoAnimate={true}
          rippleOnClick={true}
        />`;

content = content.replace(oldLaserFlow, newCubes);

fs.writeFileSync(file, content);
