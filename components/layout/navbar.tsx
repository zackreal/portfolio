"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Moon, Search, Sun } from "lucide-react";
import { useReading } from "@/hooks/use-reading";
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

const sectionIds = links.map((link) => link.id);

export default function Navbar({ onToast }: { onToast: (message: string) => void }) {
  const { lang, t, toggleLang } = useLang();
  const { theme, toggleTheme } = useTheme();
  const marker = useRef<HTMLLIElement>(null);
  const menu = useRef<HTMLUListElement>(null);
  const { active, isCompact } = useReading(sectionIds, marker);
  const [hovered, setHovered] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const palette = useRef<HTMLDialogElement>(null);

  useEscape(isMenuOpen, () => setIsMenuOpen(false));

  // Penanda meluncur ke menu yang ditunjuk kursor, lalu kembali ke bagian yang sedang dibaca.
  const marked = hovered ?? active;
  useLayoutEffect(() => {
    const place = () => {
      const link = menu.current?.querySelector<HTMLElement>(`[data-id="${marked}"]`);
      const { style } = marker.current!;
      style.opacity = link ? "1" : "0";
      if (!link) return;
      style.width = `${link.offsetWidth}px`;
      style.transform = `translateX(${link.offsetLeft}px)`;
    };
    place();
    const sizes = new ResizeObserver(place);
    sizes.observe(menu.current!);
    return () => sizes.disconnect();
  }, [marked, lang]);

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
  const { resume } = site;
  const commands: { label: Text; run: () => void }[] = [
    ...links.map((link) => ({ label: link.label, run: () => goTo(`#${link.id}`) })),
    { label: { id: "Studi kasus Bumi Charcoal", en: "Bumi Charcoal case study" }, run: () => goTo(`${BASE_PATH}/bumi-charcoal`) },
    { label: ui.tryPricing, run: () => goTo(`${BASE_PATH}/yieldpulse`) },
    ...(resume ? [{ label: ui.downloadCv, run: () => goTo(resume) }] : []),
    { label: ui.whatsapp, run: () => goTo(whatsappUrl(t(ui.whatsappMessage))) },
    { label: { id: `Salin ${site.email}`, en: `Copy ${site.email}` }, run: copyEmail },
    { label: theme === "dark" ? ui.toLight : ui.toDark, run: toggleTheme },
  ];
  const results = commands.filter((command) => t(command.label).toLowerCase().includes(query.trim().toLowerCase()));

  const activeLabel = links.find((link) => link.id === active)?.label;

  return (
    <header className="site-header" data-compact={isCompact}>
      <a href="#main" className="button button-primary skip-link">{t(ui.skipToContent)}</a>
      <nav aria-label={t(ui.mainNav)} className="nav-row">
        <a href="#home" className="nav-home">
          <span aria-hidden="true" className="logo-mark">Z</span>
          <span className="nav-name">Zacky Farel</span>
        </a>

        <span key={active} aria-hidden="true" className="nav-place">{activeLabel && t(activeLabel)}</span>

        <ul ref={menu} onPointerLeave={() => setHovered(null)} className="nav-links">
          <li ref={marker} aria-hidden="true" className="nav-marker" data-hover={hovered !== null && hovered !== active} />
          {links.slice(0, -1).map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                data-id={link.id}
                aria-current={active === link.id ? "true" : undefined}
                onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(link.id)}
                onFocus={() => setHovered(link.id)}
                onBlur={() => setHovered(null)}
                className="nav-link"
              >
                {t(link.label)}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center">
          <button type="button" onClick={openPalette} aria-label={t(ui.openPalette)} title={t(ui.openPalette)} className="icon-button nav-search">
            <Search aria-hidden="true" className="size-[18px]" />
          </button>
          <button type="button" onClick={toggleLang} aria-label={t(ui.switchLang)} className="icon-button">{lang === "id" ? "EN" : "ID"}</button>
          <button type="button" onClick={toggleTheme} aria-label={t(theme === "dark" ? ui.toLight : ui.toDark)} className="icon-button">
            {theme === "dark" ? <Sun aria-hidden="true" className="size-[18px]" /> : <Moon aria-hidden="true" className="size-[18px]" />}
          </button>
          <a href="#contact" aria-current={active === "contact" ? "true" : undefined} className="button button-primary nav-contact">{t(ui.navContact)}</a>
          <button type="button" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-expanded={isMenuOpen} aria-controls="mobile-menu" aria-label={t(isMenuOpen ? ui.closeMenu : ui.openMenu)} className="icon-button nav-toggle">
            <span aria-hidden="true" /><span aria-hidden="true" />
          </button>
        </div>
      </nav>

      <div id="mobile-menu" inert={!isMenuOpen} data-open={isMenuOpen} className="nav-sheet">
        <ul>
          {links.map((link) => (
            <li key={link.id}><a href={`#${link.id}`} aria-current={active === link.id ? "true" : undefined} onClick={() => setIsMenuOpen(false)}>{t(link.label)}</a></li>
          ))}
        </ul>
      </div>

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
