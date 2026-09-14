const fs = require('fs');

let heroFile = 'src/components/HeroSection/HeroSection.tsx';
let hero = fs.readFileSync(heroFile, 'utf8');

const leetcodeComponent = `
const LeetCode = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.195 1.823.662l2.697 2.606c.514.515 1.365.497 1.9-.038.535-.536.553-1.387.039-1.901l-2.609-2.636a5.055 5.055 0 0 0-2.415-1.22c-.116-.036-.28-.047-.549-.062l-.071-.004c-2.316-.013-4.512 1.104-5.913 2.508l-4.332 4.363a6.516 6.516 0 0 0-1.782 4.09c-.004.053-.005.107-.005.161 0 1.258.468 2.532 1.355 3.42l4.319 4.38c1.376 1.377 3.25 2.115 5.215 2.115s3.839-.738 5.215-2.115l2.697-2.607c.514-.515.532-1.366.038-1.9-.494-.535-1.345-.553-1.86-.039zM20.811 13.01H10.666c-.702 0-1.27.604-1.27 1.346s.568 1.346 1.27 1.346h10.145c.701 0 1.27-.604 1.27-1.346s-.569-1.346-1.27-1.346z"/>
  </svg>
);
`;

if (!hero.includes('const LeetCode')) {
  hero = hero.replace('import { RESUME_DATA } from "../../lib/data";', 'import { RESUME_DATA } from "../../lib/data";\n' + leetcodeComponent);
}

hero = hero.replace('{ Icon: Code2, href: RESUME_DATA.leetcode }', '{ Icon: LeetCode, href: RESUME_DATA.leetcode }');

fs.writeFileSync(heroFile, hero);
