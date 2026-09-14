const fs = require('fs');
let file = 'src/components/HeroSection/HeroSection.tsx';
let content = fs.readFileSync(file, 'utf8');

// The previous patch failed to insert the <Lanyard> tag. Let's do it right this time.
if (!content.includes('<Lanyard')) {
  content = content.replace(
    /<div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-20 px-6 sm:px-12 xl:px-0 py-12 md:py-20 relative z-10 pointer-events-none">/,
    '<Lanyard position={[0, 0, 15]} gravity={[0, -40, 0]} frontImage={generateCardImage()} />\n      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-20 px-6 sm:px-12 xl:px-0 py-12 md:py-20 relative z-10 pointer-events-none">'
  );
}

fs.writeFileSync(file, content);
