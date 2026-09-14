const fs = require('fs');

let file = 'src/components/EducationSection/EducationSection.tsx';
let content = fs.readFileSync(file, 'utf8');

const barsHtml = `            <div className="space-y-6 mt-8">
              {skills.map((skill, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-zinc-700 dark:text-zinc-200 font-medium transition-colors duration-500">{skill.name}</span>
                    <span className="text-zinc-500 dark:text-zinc-500 font-mono transition-colors duration-500">{skill.value}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-zinc-100 dark:bg-zinc-950 overflow-hidden border border-zinc-200 dark:border-zinc-800/50 transition-colors duration-500">
                    <motion.div 
                      initial={{ width: 0 }} whileInView={{ width: \`\${skill.value}%\` }} viewport={{ once: true }} transition={{ duration: 1, delay: i * 0.1 }}
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 relative"
                    >
                      <div className="absolute right-0 top-0 bottom-0 w-4 bg-white/20 blur-sm" />
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>`;

content = content.replace(
  '</ResponsiveContainer>\n            </div>\n          </HoverGlowCard>',
  '</ResponsiveContainer>\n            </div>\n' + barsHtml + '\n          </HoverGlowCard>'
);

fs.writeFileSync(file, content);
