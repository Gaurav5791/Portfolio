const fs = require('fs');
let file = 'src/components/ServicesSection/ServicesSection.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace('import { BrainCircuit, Server, Code, Database } from "lucide-react";', 'import { BrainCircuit, Server, Code, Database } from "lucide-react";\nimport TextType from "../TextType";');

const oldH2 = /<motion.h2[\s\S]*?<\/motion.h2>/;
const newH2 = `
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-5xl font-bold tracking-tight text-black dark:text-zinc-100 transition-colors duration-500">
          <TextType 
            text="What I Do"
            startOnVisible={true}
            typingSpeed={60}
            loop={false}
            showCursor={true}
            cursorClassName="text-cyan-500"
          />
        </motion.h2>
`;
content = content.replace(oldH2, newH2.trim());

fs.writeFileSync(file, content);
