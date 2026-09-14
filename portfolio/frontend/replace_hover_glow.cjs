const fs = require('fs');

let file = 'src/components/EducationSection/EducationSection.tsx';
let content = fs.readFileSync(file, 'utf8');

const oldCard = `const HoverGlowCard = ({ children, delay = 0, className = "", staggerChild = false }: { children: React.ReactNode, delay?: number, className?: string, staggerChild?: boolean }) => {
  const baseVariants = {
    hidden: { opacity: 0, y: 20, backgroundColor: "rgba(0, 0, 0, 0)", borderColor: "rgba(0, 0, 0, 0)", boxShadow: "0px 0px 0px rgba(0,0,0,0)" },
    visible: { opacity: 1, y: 0, backgroundColor: "rgba(0, 0, 0, 0)", borderColor: "rgba(0, 0, 0, 0)", boxShadow: "0px 0px 0px rgba(0,0,0,0)", transition: { duration: 0.5 } }
  };
  return (
    <motion.div
      variants={staggerChild ? baseVariants : undefined}
      initial={staggerChild ? undefined : baseVariants.hidden}
      whileInView={staggerChild ? undefined : baseVariants.visible}
      viewport={staggerChild ? undefined : { once: true }}
      whileHover={{ 
        y: -8, 
        backgroundColor: "var(--hg-bg)",
        borderColor: "var(--hg-border)",
        boxShadow: "var(--hg-shadow)",
        transition: { type: "spring", stiffness: 300, damping: 20 }
      }}
      transition={{ duration: 0.5, delay: delay }}
      className={\`theme-glow p-8 rounded-3xl glass-panel relative overflow-hidden group border border-transparent transition-none \${className}\`}
    >
      {children}
    </motion.div>
  );
};`;

const newCard = `const HoverGlowCard = ({ children, delay = 0, className = "", staggerChild = false, glowColor = "rgba(168, 85, 247, 0.8)" }: { children: React.ReactNode, delay?: number, className?: string, staggerChild?: boolean, glowColor?: string }) => {
  const baseVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };
  return (
    <motion.div
      variants={staggerChild ? baseVariants : undefined}
      initial={staggerChild ? undefined : baseVariants.hidden}
      whileInView={staggerChild ? undefined : baseVariants.visible}
      viewport={staggerChild ? undefined : { once: true }}
      whileHover={{ 
        scale: 1.02,
        boxShadow: \`0 0 15px \${glowColor}, inset 0 0 0 1px \${glowColor}\`,
        transition: { type: "spring", stiffness: 400, damping: 25 }
      }}
      transition={{ duration: 0.5, delay: delay }}
      className={\`p-8 rounded-3xl glass-panel relative overflow-hidden group transition-colors duration-500 \${className}\`}
    >
      {children}
    </motion.div>
  );
};`;

content = content.replace(oldCard, newCard);

// Now assign distinct colors in EducationSection
content = content.replace(
  /<HoverGlowCard key=\{i\} staggerChild=\{true\}>/g,
  '<HoverGlowCard key={i} staggerChild={true} glowColor={i === 0 ? "rgba(56, 189, 248, 0.6)" : "rgba(168, 85, 247, 0.6)">'
);

content = content.replace(
  /<HoverGlowCard staggerChild=\{true\}>/g,
  '<HoverGlowCard staggerChild={true} glowColor="rgba(16, 185, 129, 0.6)">'
);

fs.writeFileSync(file, content);
