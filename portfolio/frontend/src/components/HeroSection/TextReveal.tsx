import { motion } from "motion/react";
import React from "react";

interface TextRevealProps {
  text: string;
  className?: string;
  delayOffset?: number;
  wordMode?: boolean;
}

export const TextReveal: React.FC<TextRevealProps> = ({ 
  text, 
  className = "", 
  delayOffset = 0,
  wordMode = false
}) => {
  const items = wordMode ? text.split(" ") : text.split("");

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: wordMode ? 0.08 : 0.03, delayChildren: delayOffset * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
    },
  };

  return (
    <motion.div
      className={`flex flex-wrap ${className}`}
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {items.map((item, index) => (
        <motion.span
          variants={child}
          key={index}
          className="inline-block"
          style={{ marginRight: wordMode && item !== "" ? "0.25em" : "0" }}
        >
          {item === " " && !wordMode ? "\u00A0" : item}
        </motion.span>
      ))}
    </motion.div>
  );
};
