import { motion } from "motion/react";
import { Home, Code2, FolderGit2, GraduationCap, Mail } from "lucide-react";

export default function FloatingDock() {
  const links = [
    { href: "#hero", icon: Home, label: "Home" },
    { href: "#about", icon: Code2, label: "Skills" },
    { href: "#projects", icon: FolderGit2, label: "Projects" },
    { href: "#education", icon: GraduationCap, label: "Education" },
    { href: "#contact", icon: Mail, label: "Contact" },
  ];

  return (
    <motion.div
      initial={{ y: 100, opacity: 0, x: "-50%" }}
      animate={{ y: 0, opacity: 1, x: "-50%" }}
      transition={{ delay: 1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-8 left-1/2 z-50 flex items-center gap-2 p-2 rounded-2xl glass-panel shadow-2xl transition-colors duration-500"
    >
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          className="relative p-3 text-zinc-500 dark:text-zinc-400 transition-all rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-black dark:hover:text-zinc-100 group"
          title={link.label}
        >
          <link.icon className="w-5 h-5 transition-transform group-hover:scale-110" />
          
          {/* Tooltip */}
          <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 text-xs font-medium text-white dark:text-black bg-black dark:bg-zinc-100 rounded opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap">
            {link.label}
          </span>
        </a>
      ))}
    </motion.div>
  );
}
