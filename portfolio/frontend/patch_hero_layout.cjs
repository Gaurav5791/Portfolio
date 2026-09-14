const fs = require('fs');
let file = 'src/components/HeroSection/HeroSection.tsx';
let content = fs.readFileSync(file, 'utf8');

// Make the right column invisible but keep it for spacing, and move Lanyard out to absolute overlay
content = content.replace(
  /<Lanyard position=\{\[0, 0, 15\]\} gravity=\{\[0, -40, 0\]\} frontImage=\{generateCardImage\(\)\} \/>/,
  '          {/* Empty spacer for flex layout */}'
);

// Inject Lanyard as an absolute overlay over the entire hero container
content = content.replace(
  /<div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-20 px-6 sm:px-12 xl:px-0 py-12 md:py-20 relative z-10">/,
  '<Lanyard position={[0, 0, 15]} gravity={[0, -40, 0]} frontImage={generateCardImage()} />\n      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-20 px-6 sm:px-12 xl:px-0 py-12 md:py-20 relative z-10 pointer-events-none">'
);

// We need to re-enable pointer events on the left column so buttons/links still work
content = content.replace(
  /<motion\.div \n\s*className="flex-1 flex flex-col items-center md:items-start text-center md:text-left gap-8"/,
  '<motion.div \n          className="flex-1 flex flex-col items-center md:items-start text-center md:text-left gap-8 pointer-events-auto"'
);

fs.writeFileSync(file, content);
