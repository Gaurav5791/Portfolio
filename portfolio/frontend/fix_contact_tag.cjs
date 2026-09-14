const fs = require('fs');
let file = 'src/components/ContactSection/ContactSection.tsx';
let content = fs.readFileSync(file, 'utf8');

// The replacement script replaced `<div className="grid...` with `<motion.div ...`
// But the end tag wasn't replaced correctly, leaving `</div>` instead of `</motion.div>`

content = content.replace(
  /<\/form>\n      <\/div>/,
  '</form>\n      </motion.div>'
);
fs.writeFileSync(file, content);
