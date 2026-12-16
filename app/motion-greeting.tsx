"use client";

import { motion } from "motion/react";

export default function MotionGreeting() {
  return (
    <motion.p
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="text-6xl my-4 bg-linear-90 from-[#3BD9FF] via-[#8B5CF6] to-[#3BD9FF] bg-clip-text text-transparent"
    >
      Assalamu Alaykum, Hi
    </motion.p>
  );
}
