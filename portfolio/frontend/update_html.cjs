const fs = require('fs');

let file = 'index.html';
let content = fs.readFileSync(file, 'utf8');

const fonts = `
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Barlow:wght@300;400;500;600;700&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet">
`;

if (!content.includes('fonts.googleapis.com')) {
  content = content.replace('</head>', fonts + '  </head>');
  fs.writeFileSync(file, content);
}
