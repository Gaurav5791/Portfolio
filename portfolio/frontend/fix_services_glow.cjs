const fs = require('fs');
let file = 'src/components/ServicesSection/ServicesSection.tsx';
let content = fs.readFileSync(file, 'utf8');

// Add glow colors
content = content.replace(
  /color: "from-purple-500\/20"/g,
  'color: "from-purple-500/20", glowColor: "rgba(168, 85, 247, 0.6)"'
);
content = content.replace(
  /color: "from-cyan-500\/20"/g,
  'color: "from-cyan-500/20", glowColor: "rgba(6, 182, 212, 0.6)"'
);
content = content.replace(
  /color: "from-indigo-500\/20"/g,
  'color: "from-indigo-500/20", glowColor: "rgba(99, 102, 241, 0.6)"'
);
content = content.replace(
  /color: "from-emerald-500\/20"/g,
  'color: "from-emerald-500/20", glowColor: "rgba(16, 185, 129, 0.6)"'
);

// Update hover logic
content = content.replace(
  /className="group relative p-8 rounded-3xl glass-panel overflow-hidden hover:bg-white dark:hover:bg-zinc-900 hover:-translate-y-2 hover:shadow-\[0_0_40px_rgba\(2,132,199,0\.4\)\] dark:hover:shadow-\[0_0_50px_rgba\(88,28,135,0\.7\)\] transition-all duration-500"/g,
  'className="group relative p-8 rounded-3xl glass-panel overflow-hidden transition-all duration-500"'
);

// We need to inject whileHover into the motion.div
content = content.replace(
  /<motion\.div key=\{i\} initial=\{\{ opacity: 0, y: 20 \}\} whileInView=\{\{ opacity: 1, y: 0 \}\} viewport=\{\{ once: true \}\} transition=\{\{ delay: i \* 0\.1 \}\} className="group relative p-8 rounded-3xl glass-panel overflow-hidden transition-all duration-500">/g,
  `<motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, type: "spring", stiffness: 400, damping: 25 }} whileHover={{ scale: 1.02, boxShadow: \`0 0 15px \${s.glowColor}, inset 0 0 0 1px \${s.glowColor}\` }} className="group relative p-8 rounded-3xl glass-panel overflow-hidden transition-all duration-500">`
);

fs.writeFileSync(file, content);
