const fs = require('fs');
let data = fs.readFileSync('src/components/Footer/RotatingTitleCard.tsx', 'utf8');

data = data.replace(
  'const TITLES = [\n  "AI Systems Engineer",\n  "Full-Stack Developer",\n  "Computer Vision Expert",\n  "Product Builder",\n  RESUME_DATA.name\n];',
  'const TITLES = [\n  "UI/UX Designer",\n  "Frontend Developer",\n  "Backend Developer",\n  "AI Enthusiast",\n  RESUME_DATA.name\n];'
);

data = data.replace(
  'INNOVATE & BUILD',
  'PORTFOLIO & PROJECTS'
);

fs.writeFileSync('src/components/Footer/RotatingTitleCard.tsx', data);
