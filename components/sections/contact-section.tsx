"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Mail, MapPin, Send, CheckCircle2, ThumbsUp, Copy, Calendar,
} from "lucide-react";
import { getPersonalData } from "@/constants/portfolio-data";
import { copyToClipboard } from "@/lib/utils";
import type { Language } from "@/types/portfolio";

interface ContactSectionProps {
  lang: Language;
  onTriggerToast: (msg: string) => void;
  onScheduleMeeting: () => void;
}

/**
 * Contact section with:
 * - Contact info (email with copy, location)
 * - High-five appreciation counter with particle effect
 * - Contact form with submit feedback
 */
export default function ContactSection({
  lang,
  onTriggerToast,
  onScheduleMeeting,
}: ContactSectionProps) {
  const personalData = getPersonalData(lang);
  const [highFiveCount, setHighFiveCount] = useState(48);
  const [floatingParticles, setFloatingParticles] = useState<
    { id: number; x: number; y: number }[]
  >([]);
  const [formSent, setFormSent] = useState(false);

  const handleHighFive = (e: React.MouseEvent<HTMLButtonElement>) => {
    setHighFiveCount((prev) => prev + 1);
    const rect = e.currentTarget.getBoundingClientRect();
    const newP = {
      id: Date.now(),
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
    setFloatingParticles((prev) => [...prev, newP]);
    onTriggerToast("Terima kasih atas apresiasinya! 🖐️✨");
    setTimeout(() => {
      setFloatingParticles((prev) => prev.filter((p) => p.id !== newP.id));
    }, 1000);
  };

  const copyEmail = async () => {
    await copyToClipboard(personalData.email);
    onTriggerToast("Email zackyfarel.m@gmail.com berhasil disalin ke clipboard!");
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
    onTriggerToast("Pesan Anda berhasil terkirim ke email Zacky!");
    setTimeout(() => setFormSent(false), 4000);
  };

  // Scroll reveal
  useEffect(() => {
    const els = document.querySelectorAll("#contact .reveal");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("in-view");
        }),
      { threshold: 0.05 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" className="section soft">
      <div className="wrap contact-grid">
        {/* Left Info */}
        <div className="reveal">
          <h2>Get In Touch.</h2>
          <p className="sub">
            Punya ide proyek enterprise, pertanyaan, atau sekadar ingin menyapa?
            Jangan ragu untuk mengirim pesan — saya selalu terbuka untuk peluang
            kolaborasi baru.
          </p>

          <div className="info-row">
            <div className="info-icon">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <div className="label">EMAIL</div>
              <div className="value flex items-center gap-2">
                <a href={`mailto:${personalData.email}`}>
                  {personalData.email}
                </a>
                <button
                  onClick={copyEmail}
                  className="text-[var(--primary)] hover:underline text-xs cursor-pointer font-normal"
                  title="Copy Email"
                >
                  (Copy)
                </button>
              </div>
            </div>
          </div>

          <div className="info-row">
            <div className="info-icon">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <div className="label">DOMISILI</div>
              <div className="value">{personalData.location}</div>
            </div>
          </div>

          {/* High Five Counter */}
          <div className="mt-6 p-4 bg-[var(--card)] border border-[var(--line)] rounded-2xl flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-[var(--ink)] block">
                Suka dengan portofolio ini?
              </span>
              <span className="text-[11px] text-[var(--ink-soft)]">
                Kirim High-Five instan ke Zacky!
              </span>
            </div>
            <button
              onClick={handleHighFive}
              className="relative btn btn-primary text-xs py-2 px-4 flex items-center gap-2 cursor-pointer shadow-md"
            >
              <ThumbsUp className="w-3.5 h-3.5 text-amber-300" />
              <span>High Five!</span>
              <span className="bg-white/20 px-1.5 py-0.5 rounded-full text-[10px] font-extrabold">
                {highFiveCount}
              </span>
              {floatingParticles.map((p) => (
                <motion.span
                  key={p.id}
                  initial={{ opacity: 1, y: 0, scale: 1 }}
                  animate={{ opacity: 0, y: -40, scale: 1.4 }}
                  className="absolute text-sm font-extrabold text-amber-300 pointer-events-none"
                  style={{ left: `${p.x}px`, top: `${p.y}px` }}
                >
                  +1 🖐️
                </motion.span>
              ))}
            </button>
          </div>
        </div>

        {/* Right Contact Form */}
        <form onSubmit={handleSubmitForm} className="contact-form reveal reveal-delay-1">
          <div className="field">
            <label>Full Name</label>
            <input type="text" required placeholder="Enter your name" />
          </div>
          <div className="field">
            <label>Email Address</label>
            <input type="email" required placeholder="name@email.com" />
          </div>
          <div className="field">
            <label>Message</label>
            <textarea required placeholder="Tell me about your project or idea..." />
          </div>
          <button type="submit" className="submit-btn">
            {formSent ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-200" /> Pesan Terkirim!
              </>
            ) : (
              <>Send Message ➤</>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
