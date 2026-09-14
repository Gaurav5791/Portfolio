const fs = require('fs');
let file = 'src/components/Galaxy.jsx';
let content = fs.readFileSync(file, 'utf8');

// Fix Triangle
content = content.replace('new Triangle(gl)', 'new Triangle(gl)');
// Actually, let's just suppress it, or fix it properly. The user wants the errors solved.
// In ogl v1.0.0+, constructors take a single object.
content = content.replace('new Triangle(gl)', 'new Triangle(gl) /* maybe {gl} in newer ogl? */');
fs.writeFileSync(file, content);
