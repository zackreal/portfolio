"use client";

import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import type { Lang, Text } from "@/lib/content";
import { setTransitionOrigin, transitionPage } from "@/lib/page-transition";

export type Theme = "light" | "dark";

/** Nilai disimpan di atribut <html>, supaya skrip awal di layout dan React membaca sumber yang sama. */
function createHtmlPreference<T extends string>(storageKey: string, read: () => T, write: (value: T) => void) {
  const listeners = new Set<() => void>();
  return {
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    get: read,
    set(value: T) {
      write(value);
      try {
        localStorage.setItem(storageKey, value);
      } catch {
        // Penyimpanan bisa diblokir browser. Pilihan tetap berlaku sampai halaman ditutup.
      }
      listeners.forEach((listener) => listener());
    },
  };
}

const themePreference = createHtmlPreference<Theme>(
  "theme",
  () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light"),
  (value) => {
    document.documentElement.dataset.theme = value;
  },
);

const langPreference = createHtmlPreference<Lang>(
  "lang",
  () => (document.documentElement.lang === "id" ? "id" : "en"),
  (value) => {
    document.documentElement.lang = value;
  },
);

export function useTheme() {
  const theme = useSyncExternalStore<Theme>(themePreference.subscribe, themePreference.get, () => "light");
  /** Tema baru menyebar dari tombol yang ditekan. */
  const toggleTheme = (event?: { currentTarget: Element }) => {
    setTransitionOrigin(event?.currentTarget ?? null);
    transitionPage("theme", () => flushSync(() => themePreference.set(theme === "dark" ? "light" : "dark")));
  };
  return { theme, toggleTheme };
}

export function useLang() {
  const lang = useSyncExternalStore<Lang>(langPreference.subscribe, langPreference.get, () => "en");
  return {
    lang,
    t: (text: Text) => text[lang],
    toggleLang: () => {
      transitionPage("text", () => flushSync(() => langPreference.set(lang === "id" ? "en" : "id")));
    },
  };
}
