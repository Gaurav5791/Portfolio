const fs = require('fs');

let file = 'src/components/LiveBackground.tsx';
let content = fs.readFileSync(file, 'utf8');

// Add LaserFlow import
if (!content.includes('LaserFlow')) {
  content = content.replace(
    'import MagicRings from "./MagicRings";',
    'import LaserFlow from "./LaserFlow";\nimport MagicRings from "./MagicRings";'
  );
}

// Replace everything inside the main container with the LaserFlow component
const oldContent = `      {/* --- DARK MODE: CINEMATIC HLS VIDEO --- */}
      <div 
        className="absolute inset-0 transition-opacity duration-1000 ease-in-out" 
        style={{ opacity: isDark && !prefersReducedMotion ? 1 : 0 }}
      >
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover mix-blend-screen opacity-50"
        />
        {/* Cinematic Fades & Atmospheric Depth */}
        {/* Top & Bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505] opacity-80" />
        {/* Subtle radial vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#050505_100%)] opacity-70" />
        {/* Darkening layer for readability */}
        <div className="absolute inset-0 bg-black/30" />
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
            followMouse={true}
            mouseInfluence={0.15}
            parallax={0.03}
          />
        </div>
      </div>

      {/* --- DARK MODE FALLBACK (Reduced Motion) --- */}
      {isDark && prefersReducedMotion && (
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-[#050505] to-black" />
      )}

      {/* --- LIGHT MODE: CSS ATMOSPHERIC BACKGROUND --- */}
      <div 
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
            followMouse={true}
            mouseInfluence={0.1}
            parallax={0.02}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-50/80 via-zinc-50/40 to-zinc-50/90 pointer-events-none" />
      </div>

      {/* --- LIGHT MODE FALLBACK (Reduced Motion) --- */}
      {!isDark && prefersReducedMotion && (
        <div className="absolute inset-0 bg-zinc-50" />
      )}`;

const newContent = `      <div 
        className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
        style={{ opacity: !prefersReducedMotion ? 1 : 0 }}
      >
        <LaserFlow 
          color={isDark ? "#8b5cf6" : "#0ea5e9"} 
          backgroundColor={isDark ? "#050505" : "#fafafa"}
          horizontalBeamOffset={0.5}
          verticalBeamOffset={0.0}
          wispDensity={1.2}
          fogIntensity={0.5}
          flowSpeed={0.2}
        />
        {/* Subtle gradients to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-zinc-50/10 to-zinc-50/90 dark:from-transparent dark:via-[#050505]/10 dark:to-[#050505]/90 pointer-events-none" />
      </div>
      
      {prefersReducedMotion && (
         <div className="absolute inset-0 bg-zinc-50 dark:bg-[#050505]" />
      )}`;

content = content.replace(oldContent, newContent);

fs.writeFileSync(file, content);
