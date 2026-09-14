const fs = require('fs');
let file = 'src/components/EducationSection/EducationSection.tsx';
let content = fs.readFileSync(file, 'utf8');

const target = `          {/* Strategic Capabilities */}
          <HoverGlowCard staggerChild={true} glowColor="rgba(16, 185, 129, 0.6)">
            <h3 className="text-sm font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-8 transition-colors duration-500">Strategic Capabilities</h3>
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Problem Solving", color: "text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-400/10 border-amber-200 dark:border-amber-400/20" },
                { label: "Data Structures & Algorithms", color: "text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-400/10 border-purple-200 dark:border-purple-400/20" },
                { label: "REST APIs", color: "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-400/10 border-emerald-200 dark:border-emerald-400/20" },
                { label: "Database Design", color: "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-400/10 border-blue-200 dark:border-blue-400/20" },
                { label: "Computer Vision", color: "text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-400/10 border-rose-200 dark:border-rose-400/20" },
                { label: "Agile Methodologies", color: "text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-400/10 border-cyan-200 dark:border-cyan-400/20" },
              ].map((trait, i) => (`;

const replacement = `          {/* Strategic Capabilities */}
          <HoverGlowCard staggerChild={true} glowColor="rgba(16, 185, 129, 0.6)" className="flex flex-col h-full">
            <h3 className="text-sm font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-8 transition-colors duration-500">Strategic Capabilities</h3>
            <div className="flex flex-wrap gap-3 mb-12">
              {[
                { label: "Problem Solving", color: "text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-400/10 border-amber-200 dark:border-amber-400/20" },
                { label: "Data Structures & Algorithms", color: "text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-400/10 border-purple-200 dark:border-purple-400/20" },
                { label: "REST APIs", color: "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-400/10 border-emerald-200 dark:border-emerald-400/20" },
                { label: "Database Design", color: "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-400/10 border-blue-200 dark:border-blue-400/20" },
                { label: "Computer Vision", color: "text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-400/10 border-rose-200 dark:border-rose-400/20" },
                { label: "Agile Methodologies", color: "text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-400/10 border-cyan-200 dark:border-cyan-400/20" },
                { label: "Machine Learning", color: "text-fuchsia-600 dark:text-fuchsia-400 bg-fuchsia-50 dark:bg-fuchsia-400/10 border-fuchsia-200 dark:border-fuchsia-400/20" },
                { label: "Cloud Computing", color: "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-400/10 border-indigo-200 dark:border-indigo-400/20" },
                { label: "System Architecture", color: "text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-400/10 border-teal-200 dark:border-teal-400/20" },
                { label: "Object-Oriented Design", color: "text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-400/10 border-orange-200 dark:border-orange-400/20" }
              ].map((trait, i) => (`;

content = content.replace(target, replacement);

const targetBox = `<div className="mt-12 p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800/50 transition-colors duration-500">`;
const replacementBox = `<div className="mt-auto p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800/50 transition-colors duration-500">`;
content = content.replace(targetBox, replacementBox);

fs.writeFileSync(file, content);
