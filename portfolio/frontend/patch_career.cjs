const fs = require('fs');
let file = 'src/components/CareerSection/CareerSection.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace('import { useRef } from "react";', 'import { useRef } from "react";\nimport TextType from "../TextType";');

const oldH2 = /<h2 className="text-3xl md:text-5xl font-bold tracking-tight text-black dark:text-zinc-100 transition-colors duration-500">[\s\S]*?<\/h2>/;
const newH2 = `
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-black dark:text-zinc-100 transition-colors duration-500">
          <TextType 
            text="Career Journey"
            startOnVisible={true}
            typingSpeed={60}
            loop={false}
            showCursor={true}
            cursorClassName="text-purple-500"
          />
        </h2>
`;
content = content.replace(oldH2, newH2.trim());

fs.writeFileSync(file, content);
