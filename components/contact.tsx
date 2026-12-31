"use client";

import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { Check, Copy } from "lucide-react";
import SectionTitle from "@/components/section-title";
import { order, useReveal } from "@/hooks/use-reveal";
import type { Text } from "@/lib/content";
import { useLang } from "@/lib/preferences";
import { mailtoUrl, site, whatsappUrl } from "@/lib/site";
import { ui } from "@/lib/ui-text";

const topics: { id: string; label: Text }[] = [
  { id: "job", label: ui.topicJob },
  { id: "collaboration", label: ui.topicCollaboration },
  { id: "other", label: ui.topicOther },
];

const COPIED_DURATION = 2000;

function watchClock(listener: () => void) {
  const timer = window.setInterval(listener, 5000);
  return () => window.clearInterval(timer);
}

/** Jam di Jakarta, supaya orang dari zona waktu lain tahu kapan pesannya kira-kira dibaca. */
function JakartaTime() {
  const { lang, t } = useLang();
  const format = () => new Date().toLocaleTimeString(lang === "id" ? "id-ID" : "en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta" });
  const time = useSyncExternalStore(watchClock, format, () => "");
  return <>{t(ui.jakarta)}{time && `, ${time}`} (GMT+7)</>;
}

function CopyEmail({ onError }: { onError: () => void }) {
  const { t } = useLang();
  const [isCopied, setIsCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setIsCopied(true);
      window.setTimeout(() => setIsCopied(false), COPIED_DURATION);
    } catch {
      onError();
    }
  }

  return (
    <button type="button" onClick={copy} className="contact-copy">
      {isCopied ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
      <span aria-live="polite">{t(isCopied ? ui.copiedShort : ui.copyEmail)}</span>
      <span className="sr-only"> email</span>
    </button>
  );
}

export default function Contact({ onToast }: { onToast: (message: string) => void }) {
  const { t } = useLang();
  const list = useReveal<HTMLDListElement>();
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<{ name?: boolean; message?: boolean }>({});
  const [opened, setOpened] = useState<"whatsapp" | "email" | null>(null);

  function openMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (field: string) => String(data.get(field) ?? "").trim();
    const [name, company, message] = [read("name"), read("company"), read("message")];
    const missing = { name: !name, message: !message };
    setErrors(missing);
    if (missing.name || missing.message) {
      setOpened(null);
      form.current!.querySelector<HTMLElement>(missing.name ? "#contact-name" : "#contact-message")!.focus();
      return;
    }

    const topic = t(topics.find(({ id }) => id === read("topic"))!.label);
    const sender = company ? `${name}, ${company}` : name;
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    if (submitter?.value === "email") {
      setOpened("email");
      window.location.assign(mailtoUrl(`${topic}: ${sender}`, `${message}\n\n${sender}`));
    } else {
      setOpened("whatsapp");
      window.open(whatsappUrl(`${topic}\n${sender}\n\n${message}`), "_blank", "noopener");
    }
  }

  const clearError = (field: "name" | "message") => () => errors[field] && setErrors({ ...errors, [field]: false });

  return (
    <section id="contact" aria-labelledby="contact-title" className="wrap contact">
      <div className="contact-head">
        <SectionTitle id="contact-title" text={t(ui.contactTitle)} />
        <p className="text-lg leading-8">{t(ui.contactText)}</p>
      </div>

      <div className="contact-body">
        <dl ref={list} className="contact-list">
          <div className="reveal-wipe" style={order(0)}>
            <dt>Email</dt>
            <dd><a href={`mailto:${site.email}`}>{site.email}</a><CopyEmail onError={() => onToast(t(ui.copyFailed))} /></dd>
          </div>
          <div className="reveal-wipe" style={order(1)}>
            <dt>WhatsApp</dt>
            <dd><a href={whatsappUrl(t(ui.whatsappMessage))}>{site.whatsappLabel}</a></dd>
          </div>
          {site.linkedin && (
            <div className="reveal-wipe" style={order(2)}>
              <dt>LinkedIn</dt>
              <dd><a href={site.linkedin}>{site.linkedin.replace("https://www.linkedin.com/", "")}</a></dd>
            </div>
          )}
          <div className="reveal-wipe" style={order(3)}>
            <dt>{t(ui.location)}</dt>
            <dd><JakartaTime /></dd>
          </div>
          <div className="reveal-wipe" style={order(4)}>
            <dt>{t(ui.factOpen)}</dt>
            <dd>{t(ui.factOpenValue)}</dd>
          </div>
        </dl>

        <form ref={form} onSubmit={openMessage} noValidate className="contact-form world">
          <fieldset>
            <legend className="mb-2 font-semibold">{t(ui.formTopic)}</legend>
            <div className="topics">
              {topics.map((topic, index) => (
                <label key={topic.id}>
                  <input type="radio" name="topic" value={topic.id} defaultChecked={index === 0} className="sr-only" />
                  {t(topic.label)}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mb-2 block font-semibold">{t(ui.formName)}</label>
              <input id="contact-name" name="name" type="text" autoComplete="name" required aria-invalid={errors.name} aria-describedby={errors.name ? "contact-name-error" : undefined} onInput={clearError("name")} className="field" />
              {errors.name && <p id="contact-name-error" className="field-error">{t(ui.errorName)}</p>}
            </div>
            <div>
              <label htmlFor="contact-company" className="mb-2 block font-semibold">{t(ui.formCompany)} <span className="font-normal text-[var(--ink-soft)]">({t(ui.optional)})</span></label>
              <input id="contact-company" name="company" type="text" autoComplete="organization" className="field" />
            </div>
          </div>
          <div>
            <label htmlFor="contact-message" className="mb-2 block font-semibold">{t(ui.formMessage)}</label>
            <textarea id="contact-message" name="message" rows={5} required aria-invalid={errors.message} aria-describedby={errors.message ? "contact-message-error" : undefined} onInput={clearError("message")} className="field" />
            {errors.message && <p id="contact-message-error" className="field-error">{t(ui.errorMessage)}</p>}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <button type="submit" value="whatsapp" className="button button-primary">{t(ui.sendWhatsapp)}</button>
            <button type="submit" value="email" className="button button-outline">{t(ui.sendEmail)}</button>
          </div>
          <p role="status" className="text-base leading-6 text-[var(--ink-soft)]">
            {t(opened === "whatsapp" ? ui.openedWhatsapp : opened === "email" ? ui.openedEmail : ui.formNote)}
          </p>
        </form>
      </div>
    </section>
  );
}
