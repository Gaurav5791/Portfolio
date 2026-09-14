const fs = require('fs');

function fixFile(file) {
  let content = fs.readFileSync(file, 'utf8');
  
  // Wrap inner content in a motion.div to isolate the hover translation from the entrance translation!
  
  // For ProjectsSection
  if (file.includes('ProjectsSection')) {
    content = content.replace(
      /return \(\n    <motion\.div([\s\S]*?)>\n      \{children\}\n    <\/motion\.div>/m,
      `return (\n    <motion.div$1>\n      <motion.div style={{ x: springX, y: springY }} className="w-full h-full">\n        {children}\n      </motion.div>\n    </motion.div>`
    );
    // Remove style={{ transform }} from the outer div
    content = content.replace(/style=\{\{ transform \}\}\n      initial=/g, 'initial=');
  }
  
  // For ServicesSection
  if (file.includes('ServicesSection')) {
    content = content.replace(
      /return \(\n    <motion\.div ([\s\S]*?)>\n      <div className=\{\`absolute inset-0 ([\s\S]*?)\n    <\/motion\.div>/m,
      `return (\n    <motion.div $1>\n      <motion.div style={{ x: springX, y: springY }} className="w-full h-full">\n      <div className={\`absolute inset-0 $2\n      </motion.div>\n    </motion.div>`
    );
    content = content.replace(/style=\{\{ transform \}\}\n      initial=/g, 'initial=');
  }

  // For CareerSection
  if (file.includes('CareerSection')) {
    content = content.replace(
      /return \(\n    <motion\.div ([\s\S]*?)>\n      <div className=\{\`inline-flex ([\s\S]*?)\n    <\/motion\.div>/m,
      `return (\n    <motion.div $1>\n      <motion.div style={{ x: springX, y: springY }} className="w-full h-full">\n      <div className={\`inline-flex $2\n      </motion.div>\n    </motion.div>`
    );
    content = content.replace(/style=\{\{ transform \}\}\n      initial=/g, 'initial=');
  }
  
  // For EducationSection (HoverGlowCard)
  if (file.includes('EducationSection')) {
    content = content.replace(
      /return \(\n    <motion\.div\n      ref=\{ref\}([\s\S]*?)>\n      \{children\}\n    <\/motion\.div>/m,
      `return (\n    <motion.div\n      ref={ref}$1>\n      <motion.div style={{ x: springX, y: springY }} className="w-full h-full">\n        {children}\n      </motion.div>\n    </motion.div>`
    );
    content = content.replace(/style=\{\{ transform \}\}\n      variants=/g, 'variants=');
  }

  fs.writeFileSync(file, content);
}

fixFile('src/components/ProjectsSection/ProjectsSection.tsx');
fixFile('src/components/ServicesSection/ServicesSection.tsx');
fixFile('src/components/CareerSection/CareerSection.tsx');
fixFile('src/components/EducationSection/EducationSection.tsx');

