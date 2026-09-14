const fs = require('fs');
let file = 'src/components/ContactSection/ContactSection.tsx';
let content = fs.readFileSync(file, 'utf8');

// Replace the div with motion.div and apply whileHover
content = content.replace(
  /<div className="grid md:grid-cols-2 gap-16 p-8 md:p-12 rounded-\[3rem\] glass-panel hover:bg-white dark:hover:bg-zinc-900 hover:-translate-y-2 hover:shadow-\[0_0_40px_rgba\(2,132,199,0\.4\)\] dark:hover:shadow-\[0_0_50px_rgba\(88,28,135,0\.7\)\] transition-all duration-500">/,
  '<motion.div whileHover={{ scale: 1.02, boxShadow: "0 0 15px rgba(6, 182, 212, 0.6), inset 0 0 0 1px rgba(6, 182, 212, 0.6)" }} transition={{ type: "spring", stiffness: 400, damping: 25 }} className="grid md:grid-cols-2 gap-16 p-8 md:p-12 rounded-[3rem] glass-panel transition-all duration-500">'
);
content = content.replace(
  /<\/form>\n      <\/div>\n    <\/section>/,
  '</form>\n      </motion.div>\n    </section>'
);

fs.writeFileSync(file, content);
