const fs = require('fs');
let file = 'src/components/HeroSection/HeroSection.tsx';
let content = fs.readFileSync(file, 'utf8');

// Insert Lanyard right inside the <section> block, outside of any column flex containers.
if (!content.includes('<Lanyard position')) {
  content = content.replace(
    /<section id="hero" className="relative min-h-\[100vh\] flex flex-col pt-24 overflow-hidden transition-colors duration-500">/,
    '<section id="hero" className="relative min-h-[100vh] flex flex-col pt-24 overflow-hidden transition-colors duration-500">\n      <Lanyard position={[0, 0, 15]} gravity={[0, -40, 0]} frontImage={generateCardImage()} />'
  );
}

// Make sure the Left Content is clickable
content = content.replace(
  /<motion\.div \n\s*className="flex-1 flex flex-col items-center md:items-start text-center md:text-left pt-0"/,
  '<motion.div \n          className="flex-1 flex flex-col items-center md:items-start text-center md:text-left pt-0 relative z-20 pointer-events-auto"'
);

// Keep the right side empty flex spacing, but ensure it doesn't block interaction
content = content.replace(
  /<motion\.div \n\s*className="flex-1 w-full max-w-md relative flex justify-center items-center py-2"/,
  '<motion.div \n          className="flex-1 w-full max-w-md relative flex justify-center items-center py-2 pointer-events-none"'
);

fs.writeFileSync(file, content);
