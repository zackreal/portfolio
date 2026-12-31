"use client";

import { useLang } from "@/lib/preferences";
import { site, socialLinks } from "@/lib/site";
import { ui } from "@/lib/ui-text";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-1 pb-24 pt-6 sm:pb-6">
      <p>{site.name}</p>
      <ul className="flex flex-wrap gap-x-6">
        {socialLinks.map((link) => <li key={link.label}><a href={link.href} className="plain-link">{link.label}</a></li>)}
        <li><a href={site.repository} className="plain-link">{t(ui.sourceCode)}</a></li>
      </ul>
    </footer>
  );
}
