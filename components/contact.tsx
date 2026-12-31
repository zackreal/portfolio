"use client";

import SectionTitle from "@/components/section-title";
import { useState, type FormEvent, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { useLang } from "@/lib/preferences";
import { mailtoUrl, site, whatsappUrl } from "@/lib/site";
import { ui } from "@/lib/ui-text";
import { REDUCED_MOTION } from "@/lib/use-media";

type Hand = { id: number; x: number; y: number };

export default function Contact({ onToast }: { onToast: (message: string) => void }) {
  const { t } = useLang();
  const [highFives, setHighFives] = useState(0);
  const [hands, setHands] = useState<Hand[]>([]);
  const [isFlying, setIsFlying] = useState(false);

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name"));
    const url = mailtoUrl(`${t(ui.mailSubject)} ${name}`, `${data.get("message")}\n\n${name}\n${data.get("email")}`);
    const send = () => {
      window.location.assign(url);
      onToast(t(ui.draftOpened));
    };
    if (matchMedia(REDUCED_MOTION).matches) return send();
    // Formulirnya terlipat jadi pesawat kertas dulu, baru aplikasi email dibuka.
    setIsFlying(true);
    window.setTimeout(send, 1100);
    window.setTimeout(() => setIsFlying(false), 1700);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      onToast(t(ui.copied));
    } catch {
      onToast(t(ui.copyFailed));
    }
  }

  function giveHighFive(event: MouseEvent<HTMLButtonElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const count = highFives + 1;
    setHighFives(count);
    setHands((current) => [...current, { id: count, x: event.clientX - box.left, y: event.clientY - box.top }]);
    if (count === 1) onToast(t(ui.highFiveThanks));
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="wide">
      <div className="panel panel-solid grid items-center gap-x-14 gap-y-12 lg:grid-cols-[2fr_3fr]">
        <div>
          <SectionTitle id="contact-title" text={t(ui.contactTitle)} />
          <p className="mt-4">{t(ui.contactText)}</p>
          <a href={whatsappUrl(t(ui.whatsappMessage))} className="button store-button mt-6">{t(ui.whatsapp)} {site.whatsappLabel}</a>
          <div className="mt-3 flex flex-wrap items-center gap-x-5">
            <a href={`mailto:${site.email}`} className="plain-link font-semibold">{site.email}</a>
            <button type="button" onClick={copyEmail} className="plain-link">{t(ui.copyEmail)}</button>
          </div>
          <a href={mailtoUrl(t(ui.scheduleSubject), t(ui.scheduleBody))} className="plain-link">{t(ui.schedule)}</a>

          <p className="mt-10">{t(ui.highFiveText)}</p>
          <button type="button" onClick={giveHighFive} aria-label={t(ui.highFive)} className="high-five">
            <span aria-hidden="true">🖐️</span>
            {highFives > 0 && <span className="high-five-count">{highFives}</span>}
            {hands.map((hand) => (
              <motion.span
                key={hand.id}
                aria-hidden="true"
                initial={{ opacity: 1, y: 0, scale: 1 }}
                animate={{ opacity: 0, y: -70, scale: 1.8 }}
                transition={{ duration: 0.8 }}
                onAnimationComplete={() => setHands((current) => current.filter(({ id }) => id !== hand.id))}
                className="pointer-events-none absolute text-xl"
                style={{ left: hand.x, top: hand.y }}
              >
                🖐️
              </motion.span>
            ))}
          </button>
        </div>

        <div className="relative">
        {isFlying && (
          <svg aria-hidden="true" viewBox="0 0 120 100" className="paper-plane">
            <path d="M4 46 116 4 78 92 52 62z" fill="#ffffff" />
            <path d="M116 4 52 62l-4 32 14-22z" fill="var(--tone-2)" />
            <path d="M116 4 4 46l48 16z" fill="var(--tone-0)" />
          </svg>
        )}
        <form onSubmit={openDraft} inert={isFlying} data-flying={isFlying} className="paper-form world">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mb-2 block font-semibold">{t(ui.formName)}</label>
              <input id="contact-name" name="name" type="text" autoComplete="name" required className="field" />
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-2 block font-semibold">{t(ui.formEmail)}</label>
              <input id="contact-email" name="email" type="email" autoComplete="email" required className="field" />
            </div>
          </div>
          <div>
            <label htmlFor="contact-message" className="mb-2 block font-semibold">{t(ui.formMessage)}</label>
            <textarea id="contact-message" name="message" rows={6} required className="field" />
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <button type="submit" className="button button-primary">{t(ui.formSend)}</button>
            <p className="max-w-[28em] flex-1 basis-64 text-sm text-[var(--ink-soft)]">{t(ui.formNote)}</p>
          </div>
        </form>
        </div>
      </div>
    </section>
  );
}
