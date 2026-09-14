const fs = require('fs');
let data = fs.readFileSync('src/lib/data.ts', 'utf8');

// Add linkedin and resume_url
data = data.replace('github: "Gaurav5791",', 'github: "Gaurav5791",\n  linkedin: "https://www.linkedin.com/in/gaurav-kumar-gupta",\n  resume_url: "/resume.pdf",');

// Change COURSE REG to CourseReg
data = data.replace('name: "COURSE REG"', 'name: "CourseReg"');

fs.writeFileSync('src/lib/data.ts', data);
