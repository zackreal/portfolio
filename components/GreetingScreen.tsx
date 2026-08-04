"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface GreetingScreenProps {
  onComplete?: () => void;
}

const greetings = ["Hello.", "こんにちは.", "Halo.", "Bonjour.", "Hola.", "Ciao."];

export default function GreetingScreen({ onComplete }: GreetingScreenProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < greetings.length - 1) {
      const timer = setTimeout(() => {
        setIndex((prev) => prev + 1);
      }, 250);
      return () => clearTimeout(timer);
    } else {
      const finishTimer = setTimeout(() => {
        if (onComplete) {
          onComplete();
        }
      }, 600);
      return () => clearTimeout(finishTimer);
    }
  }, [index, onComplete]);

  return (
    <motion.div
      key="greeting-screen"
      initial={{ y: "0%" }}
      exit={{ 
        y: "-100%", 
        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900 text-white select-none"
    >
      <div className="flex items-center gap-3">
        <span className="w-2.5 h-2.5 rounded-full bg-purple-500 animate-ping" />
        <motion.h1
          key={index}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.2 }}
          className="text-4xl md:text-5xl font-extrabold tracking-tight font-sans text-purple-100"
        >
          {greetings[index]}
        </motion.h1>
      </div>
    </motion.div>
  );
}
