const fs = require('fs');

const content = `import { useEffect, useState } from "react";
import Galaxy from "./Galaxy";
import NeumorphicBackground from "./NeumorphicBackground";

export default function LiveBackground() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const checkDark = () => setIsDark(document.documentElement.classList.contains("dark"));
    checkDark();
    const observer = new MutationObserver(checkDark);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="fixed inset-0 z-[-50] overflow-hidden transition-colors duration-1000">
      {/* --- DARK MODE: GALAXY --- */}
      <div 
        className="absolute inset-0 transition-opacity duration-1000 ease-in-out bg-black" 
        style={{ opacity: isDark ? 1 : 0 }}
      >
        {isDark && (
          <Galaxy 
            mouseRepulsion={true}
            density={1.5}
            glowIntensity={0.5}
            saturation={0.8}
            hueShift={240}
          />
        )}
      </div>

      {/* --- LIGHT MODE: NEUMORPHIC --- */}
      <div 
        className="absolute inset-0 transition-opacity duration-1000 ease-in-out bg-white"
        style={{ opacity: !isDark ? 1 : 0 }}
      >
        {!isDark && <NeumorphicBackground />}
      </div>
    </div>
  );
}
`;

fs.writeFileSync('src/components/LiveBackground.tsx', content);
