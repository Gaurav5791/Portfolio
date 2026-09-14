const fs = require('fs');
let file = 'vite.config.ts';
let content = fs.readFileSync(file, 'utf8');

// Insert build section
const serverStr = '    server: {';
const buildStr = '    build: {\n      chunkSizeWarningLimit: 5000,\n    },\n' + serverStr;

content = content.replace(serverStr, buildStr);

fs.writeFileSync(file, content);
