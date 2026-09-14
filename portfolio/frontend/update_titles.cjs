const fs = require('fs');
let file = 'src/components/Footer/RotatingTitleCard.tsx';
let content = fs.readFileSync(file, 'utf8');

const oldTitles = `const TITLES = [
  "UI/UX Designer",
  "Frontend Developer",
  "Backend Developer",
  "AI Enthusiast",
  RESUME_DATA.name
];`;

const newTitles = `const TITLES = [
  "AI Systems Engineer",
  "Full-Stack Developer",
  "Product Builder",
  "UI/UX Designer",
  "Frontend Developer",
  "Backend Developer",
  "Machine Learning Engineer",
  "Computer Vision Engineer",
  "Creative Technologist",
  RESUME_DATA.name
];`;

content = content.replace(oldTitles, newTitles);
fs.writeFileSync(file, content);
