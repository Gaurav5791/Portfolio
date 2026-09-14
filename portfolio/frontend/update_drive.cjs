const fs = require('fs');

let dataFile = 'src/lib/data.ts';
let data = fs.readFileSync(dataFile, 'utf8');

data = data.replace(
  'resume_url: "/resume.pdf",',
  'resume_url: "https://drive.google.com/file/d/1SclCKpfJOhgYpx94GtUtvwrxJ_STH3D7/view?usp=drive_link",'
);

fs.writeFileSync(dataFile, data);
