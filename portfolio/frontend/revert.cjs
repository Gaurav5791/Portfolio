const fs = require('fs');

const liveBgContent = `import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import MagicRings from "./MagicRings";

export default function LiveBackground() {
  const [isDark, setIsDark] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const checkDark = () => setIsDark(document.documentElement.classList.contains("dark"));
    checkDark();
    
    const observer = new MutationObserver(checkDark);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const motionListener = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', motionListener);

    return () => {
      observer.disconnect();
      mediaQuery.removeEventListener('change', motionListener);
    };
  }, []);

  useEffect(() => {
    // Only init video if in dark mode, no reduced motion, and ref exists
    if (!isDark || prefersReducedMotion || !videoRef.current) return;

    const video = videoRef.current;
    const videoSrc = "https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8";

    let hls = null;
    if (Hls.isSupported()) {
      hls = new Hls({
        capLevelToPlayerSize: true,
        maxBufferSize: 30 * 1000 * 1000,
      });
      hls.loadSource(videoSrc);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(e => console.log('Autoplay prevented:', e));
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = videoSrc;
      video.addEventListener('loadedmetadata', () => {
        video.play().catch(e => console.log('Autoplay prevented:', e));
      });
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, [isDark, prefersReducedMotion]);

  return (
    <div className="fixed inset-0 z-[-50] overflow-hidden pointer-events-none bg-zinc-50 dark:bg-[#050505] transition-colors duration-1000">
      {/* --- DARK MODE: CINEMATIC HLS VIDEO --- */}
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
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505] opacity-80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#050505_100%)] opacity-70" />
        <div className="absolute inset-0 bg-black/30" />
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

      {/* --- DARK MODE FALLBACK --- */}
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

      {/* --- LIGHT MODE FALLBACK --- */}
      {!isDark && prefersReducedMotion && (
        <div className="absolute inset-0 bg-zinc-50" />
      )}

      {/* Subtle noise texture */}
      <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04] pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiAvPgo8cmVjdCB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBmaWxsPSIjMDAwIiAvPgo8L3N2Zz4=')] bg-repeat" />
    </div>
  );
}
`;
fs.writeFileSync('src/components/LiveBackground.tsx', liveBgContent);
