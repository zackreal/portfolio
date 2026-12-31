"use client";

import { useEffect, useRef, useState } from "react";
import { Command, Menu, Moon, Sun, X } from "lucide-react";
import { useEscape } from "@/hooks/use-escape";
import type { Text } from "@/lib/content";
import { useLang, useTheme } from "@/lib/preferences";
import { BASE_PATH, site, whatsappUrl } from "@/lib/site";
import { ui } from "@/lib/ui-text";

const links = [
  { id: "about", label: ui.navAbout },
  { id: "projects", label: ui.navProjects },
  { id: "experience", label: ui.navExperience },
  { id: "tools", label: ui.navTools },
  { id: "certificates", label: ui.certificateTitle },
  { id: "contact", label: ui.navContact },
];

/** Bagian yang sedang dibaca, untuk penanda di menu. */
function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    ["home", ...links.map((link) => link.id)].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

export default function Navbar({ onToast }: { onToast: (message: string) => void }) {
  const { lang, t, toggleLang } = useLang();
  const { theme, toggleTheme } = useTheme();
  const active = useActiveSection();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const palette = useRef<HTMLDialogElement>(null);

  useEscape(isMenuOpen, () => setIsMenuOpen(false));

  function openPalette() {
    setQuery("");
    palette.current?.showModal();
  }

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k") return;
      event.preventDefault();
      if (palette.current?.open) palette.current.close();
      else palette.current?.showModal();
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      onToast(t(ui.copied));
    } catch {
      onToast(t(ui.copyFailed));
    }
  }

  const goTo = (url: string) => window.location.assign(url);
  const commands: { label: Text; run: () => void }[] = [
    ...links.map((link) => ({ label: link.label, run: () => goTo(`#${link.id}`) })),
    { label: ui.tryPricing, run: () => goTo(`${BASE_PATH}/yieldpulse`) },
    { label: ui.downloadCv, run: () => goTo(site.resume) },
    { label: ui.whatsapp, run: () => goTo(whatsappUrl(t(ui.whatsappMessage))) },
    { label: { id: `Salin ${site.email}`, en: `Copy ${site.email}` }, run: copyEmail },
    { label: theme === "dark" ? ui.toLight : ui.toDark, run: toggleTheme },
  ];
  const results = commands.filter((command) => t(command.label).toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <header className="site-header">
      <a href="#main" className="button button-primary skip-link">{t(ui.skipToContent)}</a>
      <nav aria-label={t(ui.mainNav)} className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#home" className="inline-flex min-h-11 min-w-11 items-center gap-3 text-lg font-extrabold"><span aria-hidden="true" className="logo-mark">Z</span><span className="sr-only sm:not-sr-only">Zacky Farel</span></a>
        <div className="flex items-center">
          <ul className="mr-4 hidden gap-x-6 lg:flex">
            {links.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} aria-current={active === link.id ? "true" : undefined} className="nav-link">{t(link.label)}</a>
              </li>
            ))}
          </ul>
          <button type="button" onClick={openPalette} aria-label={t(ui.openPalette)} title={t(ui.openPalette)} className="icon-button">
            <Command aria-hidden="true" className="size-[18px]" />
          </button>
          <button type="button" onClick={toggleLang} aria-label={t(ui.switchLang)} className="icon-button">{lang === "id" ? "EN" : "ID"}</button>
          <button type="button" onClick={toggleTheme} aria-label={t(theme === "dark" ? ui.toLight : ui.toDark)} className="icon-button">
            {theme === "dark" ? <Sun aria-hidden="true" className="size-[18px]" /> : <Moon aria-hidden="true" className="size-[18px]" />}
          </button>
          <button type="button" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-expanded={isMenuOpen} aria-controls="mobile-menu" aria-label={t(isMenuOpen ? ui.closeMenu : ui.openMenu)} className="icon-button lg:!hidden">
            {isMenuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </nav>

      <ul id="mobile-menu" hidden={!isMenuOpen} className="wrap border-t border-[var(--line)] py-2 lg:hidden">
        {links.map((link) => (
          <li key={link.id}><a href={`#${link.id}`} onClick={() => setIsMenuOpen(false)} className="flex h-12 items-center text-lg font-semibold">{t(link.label)}</a></li>
        ))}
      </ul>

      <dialog
        ref={palette}
        aria-label={t(ui.openPalette)}
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
        className="palette"
      >
        <div className="p-3">
          <input type="search" autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t(ui.paletteHint)} aria-label={t(ui.paletteHint)} className="field" />
          <ul className="mt-2 max-h-80 overflow-y-auto">
            {results.map((command) => (
              <li key={command.label.id}>
                <button type="button" onClick={() => { palette.current?.close(); command.run(); }} className="palette-item">{t(command.label)}</button>
              </li>
            ))}
            {results.length === 0 && <li className="p-3">{t(ui.paletteEmpty)}</li>}
          </ul>
        </div>
      </dialog>
    </header>
  );
}
