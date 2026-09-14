const fs = require('fs');

let file = 'src/components/HeroSection/HeroSection.tsx';
let content = fs.readFileSync(file, 'utf8');

// Add imports
content = content.replace(
  'import { motion } from "motion/react";',
  'import { motion } from "motion/react";\nimport { useEffect, useState } from "react";\nimport Cubes from "../Cubes";'
);

// Add state for dark mode
const oldFnStart = 'export default function HeroSection() {\n  return (';
const newFnStart = `export default function HeroSection() {
  const [isDark, setIsDark] = useState(false);
  useEffect(() => {
    const checkDark = () => setIsDark(document.documentElement.classList.contains("dark"));
    checkDark();
    const observer = new MutationObserver(checkDark);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return (`

content = content.replace(oldFnStart, newFnStart);

// Replace DotPattern with Cubes
const oldDot = '{/* Background Dot Pattern with Radial Vignette Shade */}\n      <DotPattern width={24} height={24} cx={1} cy={1} cr={1.5} glow />';
const newCubes = `{/* Interactive 3D Cubes Background */}
      <div className="absolute inset-0 z-0 opacity-50 dark:opacity-80">
        <Cubes 
          gridSize={12}
          maxAngle={60}
          radius={4}
          borderStyle={isDark ? "1px dashed rgba(139, 92, 246, 0.4)" : "1px dashed rgba(14, 165, 233, 0.4)"}
          faceColor={isDark ? "#000000" : "#ffffff"}
          rippleColor={isDark ? "rgba(139, 92, 246, 0.8)" : "rgba(14, 165, 233, 0.8)"}
          rippleSpeed={1.5}
          autoAnimate={true}
          rippleOnClick={true}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white dark:to-black pointer-events-none" />
      </div>`;

content = content.replace(oldDot, newCubes);

fs.writeFileSync(file, content);
