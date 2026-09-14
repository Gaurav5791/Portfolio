const fs = require('fs');
let file = 'src/components/HeroSection/HeroSection.tsx';
let content = fs.readFileSync(file, 'utf8');

// Fix pointer events and z-index on the container
const targetContainer = `<div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex-1 flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20 pb-12 mt-12 md:mt-0">`;
const replacementContainer = `<div className="relative z-[50] max-w-7xl mx-auto px-6 w-full flex-1 flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20 pb-12 mt-12 md:mt-0 pointer-events-none">`;
content = content.replace(targetContainer, replacementContainer);

// Fix the resume link
const targetResume = `<a href="/assets/resume.pdf" target="_blank" rel="noopener noreferrer"`;
const replacementResume = `<a href="https://drive.google.com/file/d/1SclCKpfJOhgYpx94GtUtvwrxJ_STH3D7/view?usp=drive_link" target="_blank" rel="noopener noreferrer"`;
content = content.replace(targetResume, replacementResume);

fs.writeFileSync(file, content);
