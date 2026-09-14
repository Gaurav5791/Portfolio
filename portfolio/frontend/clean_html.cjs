const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');
html = html.replace('class="bg-black text-zinc-50 antialiased selection:bg-zinc-800 selection:text-zinc-50"', 'class="bg-transparent text-zinc-900 dark:text-zinc-50 antialiased"');
fs.writeFileSync('index.html', html);
