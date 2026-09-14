const fs = require('fs');

let file = 'src/components/LiveBackground.tsx';
let content = fs.readFileSync(file, 'utf8');

// Add MagicRings import
if (!content.includes('MagicRings')) {
  content = content.replace(
    'import Hls from "hls.js";',
    'import Hls from "hls.js";\nimport MagicRings from "./MagicRings";'
  );
}

// Update Light Mode background to use MagicRings instead of CSS meshes
const oldLightMode = `<div 
        className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
        style={{ opacity: !isDark && !prefersReducedMotion ? 1 : 0 }}
      >
        <motion.div
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.4, 0.6, 0.4],
            rotate: [0, 5, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] rounded-[100%] bg-zinc-200/40 blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
            rotate: [0, -5, 0]
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-20%] right-[-10%] w-[80%] h-[80%] rounded-[100%] bg-zinc-300/30 blur-[150px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-50/80 via-transparent to-zinc-50/90" />
      </div>`;

const newLightMode = `<div 
        className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
        style={{ opacity: !isDark && !prefersReducedMotion ? 1 : 0 }}
      >
        <div className="absolute inset-0 z-0">
          <MagicRings
            color="#bae6fd"
            colorTwo="#818cf8"
            ringCount={4}
            speed={0.4}
            opacity={0.6}
            alphaMode="coverage"
            baseRadius={0.4}
            lineThickness={1.5}
            blur={10}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-50/80 via-zinc-50/40 to-zinc-50/90 pointer-events-none" />
      </div>`;

content = content.replace(oldLightMode, newLightMode);

// Add MagicRings overlay to Dark Mode HLS video as well!
const oldDarkModeEnd = `<div className="absolute inset-0 bg-black/30" />
      </div>`;

const newDarkModeEnd = `<div className="absolute inset-0 bg-black/30" />
        {/* Subtle Magic Rings glowing over the video */}
        <div className="absolute inset-0 z-10 mix-blend-screen opacity-40">
          <MagicRings
            color="#6366f1"
            colorTwo="#c084fc"
            ringCount={5}
            speed={0.5}
            opacity={0.8}
            alphaMode="luminance"
            blur={4}
            baseRadius={0.3}
            lineThickness={2}
          />
        </div>
      </div>`;

content = content.replace(oldDarkModeEnd, newDarkModeEnd);

fs.writeFileSync(file, content);
