"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sun, Moon, Menu, X, Command, Workflow,
  Search, ChevronRight, Download, Calendar, Copy,
} from "lucide-react";
import { useScrollProgress } from "@/hooks/use-scroll-progress";
import { NAV_LINKS } from "@/constants/portfolio-data";
import type { ThemeMode, Language } from "@/types/portfolio";

interface NavbarProps {
  theme: ThemeMode;
  lang: Language;
  onToggleTheme: () => void;
  onToggleLang: () => void;
  onTriggerToast: (msg: string) => void;
}

/**
 * Sticky floating pill navbar with:
 * - Logo, nav links, architecture page link
 * - Cmd+K palette trigger
 * - Language toggle, theme toggle
 * - Mobile hamburger drawer
 * - Scroll progress bar
 */
export default function Navbar({
  theme, lang, onToggleTheme, onToggleLang, onTriggerToast,
}: NavbarProps) {
  const { scrollProgress, scrolledNav, activeNav } = useScrollProgress();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cmdPaletteOpen, setCmdPaletteOpen] = useState(false);
  const [cmdSearchQuery, setCmdSearchQuery] = useState("");

  // Keyboard shortcut for Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdPaletteOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setCmdPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const cmdItems = [
    { name: "Jump to Home", action: () => (window.location.href = "#home") },
    { name: "Jump to About & Skills", action: () => (window.location.href = "#about") },
    { name: "Jump to Experience", action: () => (window.location.href = "#experience") },
    { name: "Jump to Projects", action: () => (window.location.href = "#projects") },
    { name: "Jump to Testimonials", action: () => (window.location.href = "#testimonials") },
    { name: "Jump to Contact", action: () => (window.location.href = "#contact") },
    { name: "Open BPMN Architecture Page", action: () => (window.location.href = "/architecture") },
    { name: "Download CV (PDF)", action: () => { window.open("/resume.pdf", "_blank"); onTriggerToast("Mengunduh CV PDF..."); } },
    { name: "Copy Email Address", action: () => { navigator.clipboard.writeText("zackyfarel.m@gmail.com"); onTriggerToast("Email berhasil disalin!"); } },
    { name: "Toggle Dark / Light Theme", action: onToggleTheme },
  ].filter((item) => item.name.toLowerCase().includes(cmdSearchQuery.toLowerCase()));

  return (
    <>
      {/* Scroll Progress Bar */}
      <div className="progress-bar" style={{ width: `${scrollProgress}%` }} />

      {/* Command Palette Overlay */}
      <AnimatePresence>
        {cmdPaletteOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCmdPaletteOpen(false)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-24 px-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: -10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: -10 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[var(--card)] border border-[var(--line)] rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl"
            >
              <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--line)]">
                <Search className="w-4 h-4 text-[var(--ink-soft)]" />
                <input
                  type="text"
                  autoFocus
                  placeholder="Type a command or search section..."
                  value={cmdSearchQuery}
                  onChange={(e) => setCmdSearchQuery(e.target.value)}
                  className="w-full bg-transparent text-xs font-bold text-[var(--ink)] focus:outline-none"
                />
                <span className="text-[10px] font-bold bg-[var(--bg-soft)] text-[var(--ink-soft)] px-2 py-0.5 rounded border border-[var(--line)]">
                  ESC
                </span>
              </div>
              <div className="p-2 max-h-64 overflow-y-auto space-y-1">
                {cmdItems.length > 0 ? (
                  cmdItems.map((item, i) => (
                    <button
                      key={i}
                      onClick={() => { item.action(); setCmdPaletteOpen(false); }}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-bold text-[var(--ink)] hover:bg-[var(--bg-soft)] hover:text-[var(--primary)] transition-colors flex items-center justify-between cursor-pointer"
                    >
                      <span>{item.name}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-[var(--ink-soft)]" />
                    </button>
                  ))
                ) : (
                  <div className="text-center py-6 text-xs text-[var(--ink-soft)]">
                    No commands found matching &quot;{cmdSearchQuery}&quot;
                  </div>
                )}
              </div>
              <div className="px-4 py-2 bg-[var(--bg-soft)] border-t border-[var(--line)] text-[10px] text-[var(--ink-soft)] flex justify-between">
                <span>Navigation shortcut</span>
                <span className="font-bold">⌘ K / Ctrl K</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navbar */}
      <header>
        <nav className={`nav ${scrolledNav ? "scrolled" : ""}`}>
          <a href="#home" className="logo">
            ZFM<span>.</span>
          </a>

          <ul className="nav-links">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className={activeNav === link.id ? "active" : ""}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <Link
                href="/architecture"
                className="bg-indigo-500/10 text-[var(--primary)] border border-[var(--primary)]/30 hover:bg-[var(--primary)] hover:text-white"
              >
                <Workflow className="w-3.5 h-3.5" /> Architecture
              </Link>
            </li>
          </ul>

          <div className="nav-right">
            <button
              onClick={() => setCmdPaletteOpen(true)}
              className="icon-btn font-bold text-[10px] hidden sm:flex gap-1"
              title="Search Command Palette (Cmd + K)"
            >
              <Command className="w-3.5 h-3.5" />
            </button>
            <div onClick={onToggleLang} className="lang">
              🌐 {lang}
            </div>
            <button
              onClick={onToggleTheme}
              aria-label="Toggle Dark Mode"
              className="icon-btn"
            >
              {theme === "light" ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4 text-amber-400" />
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="burger md:hidden icon-btn"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-[var(--bg)] z-50 p-6 flex flex-col justify-center space-y-6 md:hidden"
          >
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-6 right-6 p-2 text-[var(--ink-soft)] hover:text-[var(--ink)]"
            >
              <X className="w-8 h-8" />
            </button>
            <div className="flex flex-col space-y-4 text-center">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-extrabold capitalize text-[var(--ink)] hover:text-[var(--primary)] transition-colors py-2 border-b border-[var(--line)]"
                >
                  {link.label}
                </a>
              ))}
              <Link
                href="/architecture"
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-extrabold text-[var(--primary)] py-2 border-b border-[var(--line)] flex items-center justify-center gap-2"
              >
                <Workflow className="w-6 h-6" /> BPMN Architecture
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
