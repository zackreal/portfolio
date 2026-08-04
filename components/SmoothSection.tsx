"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SmoothSectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  delay?: number;
}

export default function SmoothSection({ children, id, className = "", delay = 0 }: SmoothSectionProps) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

interface SmoothCardProps {
  children: ReactNode;
  className?: string;
}

export function SmoothCard({ children, className = "" }: SmoothCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } }}
      whileTap={{ scale: 0.98 }}
      className={`transition-shadow duration-300 ${className}`}
    >
      {children}
    </motion.div>
  );
}
