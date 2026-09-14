const fs = require('fs');
let file = 'src/components/AboutSection/AboutSection.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace('import { Code2, Award, FolderGit2, GraduationCap } from "lucide-react";', 'import { Code2, Award, FolderGit2, GraduationCap } from "lucide-react";\nimport TextType from "../TextType";');

const oldH2 = /<motion.h2[\s\S]*?<\/motion.h2>/;
const newH2 = `
        <motion.h2 
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-black dark:text-zinc-100 transition-colors duration-500"
        >
          <TextType 
            text="The Mind Behind the Code"
            startOnVisible={true}
            typingSpeed={60}
            loop={false}
            showCursor={true}
            cursorClassName="text-indigo-500"
          />
        </motion.h2>
`;
content = content.replace(oldH2, newH2.trim());

fs.writeFileSync(file, content);
