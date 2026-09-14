import { motion } from "motion/react";

export default function NeumorphicBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#fafafa] dark:hidden z-0">
      {/* 
        Claymorphism characteristics:
        - Light, pastel, or off-white background
        - Double inner shadows (inset) for volume
        - Drop shadows for floating 
        - Organic border radii (squircle or blob)
      */}
      
      {/* Claymorphic Blob 1 (Soft Neutral) */}
      <motion.div
        animate={{ y: [0, -20, 0], x: [0, 15, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[5%] left-[5%] w-72 h-72 rounded-[40%_60%_70%_30%/40%_50%_60%_50%]"
        style={{
          background: "#fafafa",
          boxShadow: "15px 15px 30px #d4d4d8, -15px -15px 30px #ffffff, inset -10px -10px 20px rgba(0,0,0,0.05), inset 10px 10px 20px rgba(255,255,255,1)"
        }}
      />
      
      {/* Claymorphic Blob 2 (Blue-ish hint) */}
      <motion.div
        animate={{ y: [0, 30, 0], x: [0, -20, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[5%] right-[5%] w-96 h-96 rounded-[50%_50%_30%_70%/50%_40%_60%_50%]"
        style={{
          background: "#f8fafc",
          boxShadow: "20px 20px 40px #cbd5e1, -20px -20px 40px #ffffff, inset -15px -15px 30px rgba(0,0,0,0.05), inset 15px 15px 30px rgba(255,255,255,1)"
        }}
      />
      
      {/* Claymorphic Squircle 3 */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], rotate: [0, 15, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute top-[35%] right-[25%] w-56 h-56 rounded-[3rem]"
        style={{
          background: "#fafafa",
          boxShadow: "12px 12px 24px #d4d4d8, -12px -12px 24px #ffffff, inset -8px -8px 16px rgba(0,0,0,0.04), inset 8px 8px 16px rgba(255,255,255,1)"
        }}
      />
      
       {/* Claymorphic Blob 4 (Purple-ish hint) */}
       <motion.div
        animate={{ y: [0, -25, 0], x: [0, -10, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        className="absolute bottom-[40%] left-[20%] w-40 h-40 rounded-[60%_40%_50%_50%/40%_60%_50%_60%]"
        style={{
          background: "#faf5ff",
          boxShadow: "10px 10px 20px #e9d5ff, -10px -10px 20px #ffffff, inset -10px -10px 20px rgba(0,0,0,0.05), inset 10px 10px 20px rgba(255,255,255,1)"
        }}
      />
    </div>
  );
}
