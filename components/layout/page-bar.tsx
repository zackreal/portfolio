"use client";

import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import { useLang, useTheme } from "@/lib/preferences";
import { ui } from "@/lib/ui-text";

/** Bar atas untuk halaman selain halaman utama. */
export default function PageBar({ backTo }: { backTo: string }) {
  const { lang, t, toggleLang } = useLang();
  const { theme, toggleTheme } = useTheme();
  return (
    <header className="site-header">
      <div className="nav-row">
        <Link href={backTo} className="nav-home">
          <span aria-hidden="true" className="logo-mark">Z</span>
          <span>{t(ui.backToPortfolio)}</span>
        </Link>
        <div className="flex">
          <button type="button" onClick={toggleLang} aria-label={t(ui.switchLang)} className="icon-button">{lang === "id" ? "EN" : "ID"}</button>
          <button type="button" onClick={toggleTheme} aria-label={t(theme === "dark" ? ui.toLight : ui.toDark)} className="icon-button">
            {theme === "dark" ? <Sun aria-hidden="true" className="size-[18px]" /> : <Moon aria-hidden="true" className="size-[18px]" />}
          </button>
        </div>
      </div>
    </header>
  );
}
