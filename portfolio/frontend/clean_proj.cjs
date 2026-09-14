const fs = require('fs');
let content = fs.readFileSync('src/components/ProjectsSection/ProjectsSection.tsx', 'utf8');
content = content.replace('import { ArrowUpRight } from "lucide-react";\nimport { ArrowUpRight } from "lucide-react";', 'import { ArrowUpRight } from "lucide-react";');
fs.writeFileSync('src/components/ProjectsSection/ProjectsSection.tsx', content);
