const fs = require('fs');

let footer = fs.readFileSync('src/components/Footer/Footer.tsx', 'utf8');
footer = footer.replace(/bg-white dark:bg-black/, 'bg-transparent');
fs.writeFileSync('src/components/Footer/Footer.tsx', footer);

