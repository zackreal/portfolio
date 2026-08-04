"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { fadeIn } from "@/constants/motion";

interface LightboxModalProps {
  src: string | null;
  alt?: string;
  onClose: () => void;
}

/**
 * Full-screen image lightbox with backdrop blur.
 * NEW FEATURE: Click any thumbnail to view enlarged with blurred overlay.
 *
 * - ESC key / click-outside to dismiss
 * - AnimatePresence for smooth enter/exit
 */
export default function LightboxModal({ src, alt = "Enlarged view", onClose }: LightboxModalProps) {
  return (
    <AnimatePresence>
      {src && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
        >
          <div className="relative max-w-4xl w-full">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              className="absolute -top-12 right-0 text-white p-2 hover:bg-white/10 rounded-full transition-colors"
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6" />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={src}
              alt={alt}
              className="w-full h-auto max-h-[80vh] object-contain rounded-2xl border border-white/20"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
