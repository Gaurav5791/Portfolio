const fs = require('fs');
let data = fs.readFileSync('src/lib/data.ts', 'utf8');

data = data.replace(
  'linkedin: "https://www.linkedin.com/in/gaurav-kumar-gupta",',
  'linkedin: "https://www.linkedin.com/in/gaurav-kumar-gupta-856596364/",'
);

fs.writeFileSync('src/lib/data.ts', data);
