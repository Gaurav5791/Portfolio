const fs = require('fs');

let file = 'src/components/EducationSection/EducationSection.tsx';
let content = fs.readFileSync(file, 'utf8');

// Replace the simple grid container with a motion.div that handles staggering
content = content.replace(
  '<div className="grid md:grid-cols-2 gap-12">',
  '<motion.div \n          initial="hidden"\n          whileInView="visible"\n          viewport={{ once: true, margin: "-100px" }}\n          variants={{\n            hidden: { opacity: 0 },\n            visible: {\n              opacity: 1,\n              transition: { staggerChildren: 0.15 }\n            }\n          }}\n          className="grid md:grid-cols-2 gap-12"\n        >'
);

// We need to make sure the closing tag matches the new motion.div
// Since it's <div className="grid md:grid-cols-2 gap-12">, the closing tag is </div> before </div> </div> </section>
// Let's use a regex to replace the specific closing div.
content = content.replace(
  /<\/div>\s*<\/div>\s*<\/section>/,
  '</motion.div>\n      </div>\n    </section>'
);

// We also need to update the children to use variants instead of hardcoded delay
// For HoverGlowCard in the skills section, we need to allow it to receive variants.
// Wait, HoverGlowCard has its own initial/whileInView. If it's a child of a staggered parent, 
// the parent's variants will trigger the child's variants ONLY IF the child doesn't have its own initial/whileInView, OR if we pass variants to it.
// Let's modify HoverGlowCard to optionally act as a staggered child.

content = content.replace(
  'const HoverGlowCard = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => {',
  `const HoverGlowCard = ({ children, delay = 0, className = "", staggerChild = false }: { children: React.ReactNode, delay?: number, className?: string, staggerChild?: boolean }) => {
  const baseVariants = {
    hidden: { opacity: 0, y: 20, backgroundColor: "rgba(0, 0, 0, 0)", borderColor: "rgba(0, 0, 0, 0)", boxShadow: "0px 0px 0px rgba(0,0,0,0)" },
    visible: { opacity: 1, y: 0, backgroundColor: "rgba(0, 0, 0, 0)", borderColor: "rgba(0, 0, 0, 0)", boxShadow: "0px 0px 0px rgba(0,0,0,0)", transition: { duration: 0.5, delay: delay } }
  };
`
);

content = content.replace(
  'initial={{ opacity: 0, y: 20, backgroundColor: "rgba(0, 0, 0, 0)", borderColor: "rgba(0, 0, 0, 0)", boxShadow: "0px 0px 0px rgba(0,0,0,0)" }}\n      whileInView={{ opacity: 1, y: 0, backgroundColor: "rgba(0, 0, 0, 0)", borderColor: "rgba(0, 0, 0, 0)", boxShadow: "0px 0px 0px rgba(0,0,0,0)" }}\n      viewport={{ once: true }}',
  'variants={staggerChild ? baseVariants : undefined}\n      initial={staggerChild ? undefined : baseVariants.hidden}\n      whileInView={staggerChild ? undefined : baseVariants.visible}\n      viewport={staggerChild ? undefined : { once: true }}'
);

content = content.replace(
  '<HoverGlowCard delay={0.1}>',
  '<HoverGlowCard staggerChild={true}>'
);

content = content.replace(
  '<HoverGlowCard delay={0.2}>',
  '<HoverGlowCard staggerChild={true}>'
);

fs.writeFileSync(file, content);
