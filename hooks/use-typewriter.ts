"use client";

import { useState, useEffect, useCallback } from "react";

/**
 * Typewriter effect hook that cycles through an array of strings.
 * Types characters one by one, pauses, then deletes before moving to next.
 */
export function useTypewriter(words: string[]) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    let speed = isDeleting ? 45 : 85;

    if (!isDeleting && text === currentWord) {
      speed = 1400; // Pause at full word
    } else if (isDeleting && text === "") {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
      speed = 300; // Brief pause before next word
    }

    const timer = setTimeout(() => {
      setText((prev) =>
        isDeleting
          ? currentWord.substring(0, prev.length - 1)
          : currentWord.substring(0, prev.length + 1)
      );
      if (!isDeleting && text === currentWord) {
        setIsDeleting(true);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex, words]);

  return text;
}
