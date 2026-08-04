"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import { REACTION_EMOJIS } from "@/constants/portfolio-data";
import { popoverBounce } from "@/constants/motion";

interface EmojiReactionBarProps {
  /** Unique ID for this reaction bar instance */
  itemId: string;
}

/**
 * Interactive emoji reaction popover with spring-bounce animation.
 * Clicking the heart button reveals emoji picker; selecting an emoji
 * increments its local count. Each instance maintains independent state.
 *
 * NEW FEATURE from reference: arsaludin.my.id reaction system.
 */
/** Helper to generate deterministic initial reaction counts based on itemId (prevents SSR hydration mismatch) */
function getInitialReactions(itemId: string) {
  const seed = itemId.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return {
    "❤️": (seed % 12) + 6,
    "🔥": ((seed * 7) % 8) + 3,
  };
}

export default function EmojiReactionBar({ itemId }: EmojiReactionBarProps) {
  const [reactions, setReactions] = useState<Record<string, number>>(() =>
    getInitialReactions(itemId)
  );
  const [showPicker, setShowPicker] = useState(false);

  const totalReactions = Object.values(reactions).reduce((a, b) => a + b, 0);

  const handleSelectEmoji = (emoji: string) => {
    setReactions((prev) => ({
      ...prev,
      [emoji]: (prev[emoji] || 0) + 1,
    }));
    setShowPicker(false);
  };

  return (
    <div className="relative">
      <button
        onClick={(e) => {
          e.stopPropagation();
          setShowPicker(!showPicker);
        }}
        className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--bg-soft)] border border-[var(--line)] text-[var(--ink)] hover:border-[var(--primary)]/30 transition text-xs font-bold cursor-pointer"
        aria-label="React to this project"
      >
        <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
        <span>{totalReactions}</span>
      </button>

      <AnimatePresence>
        {showPicker && (
          <motion.div
            variants={popoverBounce}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute left-0 bottom-full mb-2.5 flex gap-1.5 p-2 rounded-full bg-[var(--card-solid)] border border-[var(--line)] shadow-2xl z-50 whitespace-nowrap backdrop-blur-md"
          >
            {REACTION_EMOJIS.map((emoji) => (
              <button
                key={emoji}
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelectEmoji(emoji);
                }}
                className="hover:scale-125 transition-transform p-1 text-base cursor-pointer"
                aria-label={`React with ${emoji}`}
              >
                {emoji}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
