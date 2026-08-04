"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, MessageSquare } from "lucide-react";
import { slideInRight, fadeIn } from "@/constants/motion";
import type { Comment } from "@/types/portfolio";

interface CommentDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  projectTitle: string;
}

/**
 * Slide-in comment drawer panel from the right side.
 * NEW FEATURE from reference: Comment system for project cards.
 *
 * - Spring physics animation for smooth slide-in
 * - Backdrop blur overlay
 * - Local state for comments (no backend)
 */
export default function CommentDrawer({
  isOpen,
  onClose,
  projectTitle,
}: CommentDrawerProps) {
  const [comments, setComments] = useState<Comment[]>([
    {
      id: "1",
      author: "Zulvan Yahya",
      text: "Fitur audit log di SIMAD ini arsitekturnya rapi banget, Zack!",
      createdAt: "2 hari yang lalu",
    },
  ]);
  const [newComment, setNewComment] = useState("");
  const [authorName, setAuthorName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !authorName.trim()) return;

    setComments([
      ...comments,
      {
        id: Date.now().toString(),
        author: authorName,
        text: newComment,
        createdAt: "Baru saja",
      },
    ]);
    setNewComment("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-[var(--card-solid)] border-l border-[var(--line)] p-6 flex flex-col justify-between shadow-2xl"
          >
            {/* Header */}
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[var(--line)]">
                <div className="flex items-center gap-2 text-[var(--ink)] font-bold text-sm">
                  <MessageSquare className="w-4 h-4" />
                  <span>Komentar — {projectTitle}</span>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-[var(--ink-soft)] hover:text-[var(--ink)] hover:bg-[var(--bg-soft)] transition-colors cursor-pointer"
                  aria-label="Close comment drawer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Comments List */}
              <div className="mt-5 space-y-3 max-h-[60vh] overflow-y-auto pr-1">
                {comments.map((c) => (
                  <div
                    key={c.id}
                    className="p-3.5 rounded-xl border border-[var(--line)] bg-[var(--bg-soft)]"
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-bold text-[var(--ink)]">
                        {c.author}
                      </span>
                      <span className="text-[10px] text-[var(--ink-soft)]">
                        {c.createdAt}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--ink-soft)] leading-relaxed">
                      {c.text}
                    </p>
                  </div>
                ))}

                {comments.length === 0 && (
                  <div className="text-center py-12 text-xs text-[var(--ink-soft)]">
                    Belum ada komentar. Jadilah yang pertama!
                  </div>
                )}
              </div>
            </div>

            {/* Comment Form */}
            <form
              onSubmit={handleSubmit}
              className="pt-4 border-t border-[var(--line)] space-y-3"
            >
              <input
                type="text"
                placeholder="Nama kamu..."
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-[var(--bg-soft)] border border-[var(--line)] text-xs text-[var(--ink)] font-medium focus:outline-none focus:border-[var(--primary)]/50 transition-colors"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Tulis komentar..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="flex-1 px-3 py-2.5 rounded-xl bg-[var(--bg-soft)] border border-[var(--line)] text-xs text-[var(--ink)] font-medium focus:outline-none focus:border-[var(--primary)]/50 transition-colors"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-[var(--primary)] text-white font-bold text-xs flex items-center gap-1.5 hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Kirim <Send className="w-3 h-3" />
                </button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
