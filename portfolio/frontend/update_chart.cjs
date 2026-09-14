const fs = require('fs');

let file = 'src/components/EducationSection/EducationSection.tsx';
let content = fs.readFileSync(file, 'utf8');

// Add Recharts import
if (!content.includes('recharts')) {
  content = content.replace(
    'import { GraduationCap, Award } from "lucide-react";',
    'import { GraduationCap, Award } from "lucide-react";\nimport { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from "recharts";'
  );
}

// Chart data
const chartData = `  const chartData = [
    { subject: 'Python', A: 95, fullMark: 100 },
    { subject: 'Java', A: 85, fullMark: 100 },
    { subject: 'React', A: 80, fullMark: 100 },
    { subject: 'SQL', A: 90, fullMark: 100 },
    { subject: 'C++', A: 85, fullMark: 100 },
    { subject: 'GenAI', A: 75, fullMark: 100 },
  ];`;

if (!content.includes('const chartData')) {
  content = content.replace(
    'const skills = [',
    chartData + '\n\n  const skills = ['
  );
}

// Custom Tooltip for radar chart
const customTooltip = `
const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-black/80 dark:bg-white/90 backdrop-blur-md text-white dark:text-black px-3 py-2 rounded-lg text-xs font-mono border border-white/10 dark:border-black/10 shadow-xl">
        <p className="font-bold mb-1">{payload[0].payload.subject}</p>
        <p className="opacity-80">Proficiency: {payload[0].value}%</p>
      </div>
    );
  }
  return null;
};
`;

if (!content.includes('CustomTooltip')) {
  content = content.replace(
    '// Unified Framer Motion Hover-Glow Card',
    customTooltip + '\n// Unified Framer Motion Hover-Glow Card'
  );
}

// Replace the linear progress bars with the Recharts Radar Chart
const oldHtml = `<div className="space-y-6">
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

const newChartHtml = `<div className="h-[280px] w-full mt-4 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="75%" data={chartData}>
                  <PolarGrid stroke="rgba(168, 85, 247, 0.2)" />
                  <PolarAngleAxis 
                    dataKey="subject" 
                    tick={{ fill: "currentColor", fontSize: 12, opacity: 0.7 }} 
                    className="text-zinc-600 dark:text-zinc-400"
                  />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Radar 
                    name="Skills" 
                    dataKey="A" 
                    stroke="rgba(168, 85, 247, 0.8)" 
                    fill="url(#colorUv)" 
                    fillOpacity={0.6} 
                  />
                  <defs>
                    <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="rgba(99, 102, 241, 1)" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="rgba(168, 85, 247, 1)" stopOpacity={0.2}/>
                    </linearGradient>
                  </defs>
                </RadarChart>
              </ResponsiveContainer>
            </div>`;

content = content.replace(oldHtml, newChartHtml);

fs.writeFileSync(file, content);
