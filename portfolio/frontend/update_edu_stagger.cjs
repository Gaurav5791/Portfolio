const fs = require('fs');

let file = 'src/components/EducationSection/EducationSection.tsx';
let content = fs.readFileSync(file, 'utf8');

// For the first grid (Academic Background)
content = content.replace(
  '<div className="grid md:grid-cols-2 gap-6">',
  '<motion.div \n          initial="hidden"\n          whileInView="visible"\n          viewport={{ once: true, margin: "-50px" }}\n          variants={{\n            hidden: { opacity: 0 },\n            visible: {\n              opacity: 1,\n              transition: { staggerChildren: 0.2 }\n            }\n          }}\n          className="grid md:grid-cols-2 gap-6"\n        >'
);

content = content.replace(
  /<\/HoverGlowCard>\n          \)\)}\n        <\/div>/,
  '</HoverGlowCard>\n          ))}\n        </motion.div>'
);

// We need to update the delay parameter passed to HoverGlowCard in the map to staggerChild
content = content.replace(
  '<HoverGlowCard key={i} delay={i * 0.1}>',
  '<HoverGlowCard key={i} staggerChild={true}>'
);

fs.writeFileSync(file, content);
