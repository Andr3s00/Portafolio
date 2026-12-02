"use client";

import { motion } from "motion/react";

interface EntranceProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function Entrance({ children, delay = 0, className }: EntranceProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
