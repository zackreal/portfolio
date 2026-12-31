"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

interface ToastNotificationProps {
  message: string | null;
}

/**
 * Global toast notification that slides in from bottom-right.
 * Shows success feedback for user actions.
 */
export default function ToastNotification({ message }: ToastNotificationProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-6 right-6 z-50 bg-[var(--night)] text-white border border-[var(--night-line)] px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 text-xs font-semibold"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-none" />
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
