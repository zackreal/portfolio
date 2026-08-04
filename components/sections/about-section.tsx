"use client";

import { useState, useEffect } from "react";
import { Download, Calendar, GraduationCap, CheckCircle2, Eye, Award, ShieldCheck, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { SKILLS, CERTIFICATES } from "@/constants/portfolio-data";
import type { Language, CertificateItem } from "@/types/portfolio";
import { getPersonalData } from "@/constants/portfolio-data";

interface AboutSectionProps {
  lang: Language;
  activeSkillHighlight: string | null;
  onSkillHighlight: (skill: string | null) => void;
  onScheduleMeeting: () => void;
  onTriggerToast: (msg: string) => void;
}

/**
 * About section containing:
 * - Bio card with education info
 * - Interactive tech skills matrix with cross-reference highlight
 * - Certificates infinite marquee carousel + detail modal
 */
export default function AboutSection({
  lang, activeSkillHighlight, onSkillHighlight, onScheduleMeeting, onTriggerToast,
}: AboutSectionProps) {
  const personalData = getPersonalData(lang);
  const marqueeCertificates = [...CERTIFICATES, ...CERTIFICATES];
  const [activeModalCert, setActiveModalCert] = useState<CertificateItem | null>(null);

  // Scroll reveal observer
  useEffect(() => {
    const els = document.querySelectorAll("#about .reveal");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in-view"); }),
      { threshold: 0.05 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeSkillHighlight]);

  return (
    <>
      <section id="about" className="section soft">
        {/* Bio Grid */}
        <div className="wrap about-grid">
          <div className="about-photo reveal">
            <GraduationCap className="w-12 h-12 mb-2 text-indigo-200" />
            <h3 className="text-lg font-extrabold text-white">UPN &quot;Veteran&quot; Jakarta</h3>
            <p className="text-xs text-indigo-100 mt-1 font-semibold">S1 Sistem Informasi</p>
            <span className="mt-3 px-3 py-1 bg-white/15 backdrop-blur-md rounded-full text-xs font-bold border border-white/20">
              Semester 6 • Enterprise Systems
            </span>
          </div>

          <div className="reveal reveal-delay-1">
            <div className="tag-line">
              I AM <span className="pill-hl serif blue">Zacky Farel</span>, <span className="pill-hl green">FULLSTACK DEVELOPER</span>
            </div>
            <p>{personalData.bio}</p>
            <div className="flex flex-wrap gap-3">
              <a href="/resume.pdf" download className="btn btn-dark">
                <Download className="w-4 h-4" /> DOWNLOAD CV (PDF)
              </a>
              <button onClick={onScheduleMeeting} className="btn btn-outline">
                <Calendar className="w-4 h-4" /> Schedule 15-Min Meeting
              </button>
            </div>
          </div>
        </div>

        {/* Skills Matrix */}
        <div className="wrap skills-head reveal">
          <h2 className="h2">
            Tech <span className="accent">Skills & Matrix</span>.
          </h2>
          <p className="sub text-xs text-[var(--ink-soft)] max-w-md mx-auto mt-1">
            Klik pada mana-mana skill untuk menyorot proyek & pengalaman yang menggunakan teknologi tersebut.
          </p>
        </div>

        <div className="wrap">
          <div className="skill-grid reveal">
            {SKILLS.map((sk) => {
              const isActive = activeSkillHighlight === sk.name;
              return (
                <div
                  key={sk.name}
                  onClick={() => onSkillHighlight(isActive ? null : sk.name)}
                  className={`skill-chip ${isActive ? "active" : ""}`}
                >
                  <span className="chip-dot" style={{ backgroundColor: sk.dotColor }} />
                  <span>{sk.name}</span>
                  {isActive && <CheckCircle2 className="w-3.5 h-3.5 text-[var(--primary)] ml-1" />}
                </div>
              );
            })}
          </div>
          {activeSkillHighlight && (
            <div className="text-center mt-3 text-xs text-[var(--primary)] font-bold mb-8">
              Menampilkan sorotan untuk skill: &quot;{activeSkillHighlight}&quot; (Klik lagi untuk menghentikan sorotan)
            </div>
          )}
        </div>

        {/* Certificates Marquee */}
        <div className="wrap cert-head reveal">
          <h2 className="h2 mb-0">
            Certificates & <span className="accent">Awards</span>.
          </h2>
          <p className="sub text-xs text-[var(--ink-soft)] mt-1 mx-auto">
            Arahkan kursor untuk menjeda marquee dan klik untuk kredensial lengkap.
          </p>
        </div>

        <div className="wrap reveal">
          <div className="cert-marquee-viewport">
            <div className="cert-marquee-track">
              {marqueeCertificates.map((crt, idx) => (
                <div
                  key={`${crt.id}-${idx}`}
                  onClick={() => setActiveModalCert(crt)}
                  className="cert-carousel-card"
                >
                  <div className="cert-card">
                    <div className="cert-thumb">
                      <img src={crt.image} alt={crt.title} />
                      <div className="overlay-preview">
                        <Eye className="w-4 h-4" /> Quick View & Credentials
                      </div>
                    </div>
                    <div className="cert-body">
                      <span className="badge-cert">{crt.badge}</span>
                      <div className="name">{crt.title}</div>
                      <div className="issuer">
                        <span>{crt.issuer}</span>
                        <span className="font-bold text-[var(--ink)]">{crt.year}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certificate Detail Modal */}
      <AnimatePresence>
        {activeModalCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModalCert(null)}
            className="modal-overlay"
          >
            <motion.div
              initial={{ scale: 0.92, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="modal-box"
            >
              <button onClick={() => setActiveModalCert(null)} className="modal-close">
                <X className="w-4 h-4" />
              </button>
              <div className="relative h-64 w-full overflow-hidden bg-slate-900 flex items-center justify-center">
                <img src={activeModalCert.image} alt={activeModalCert.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex items-end p-6">
                  <div className="text-white">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-500/80 backdrop-blur-md rounded-full text-[10px] font-extrabold uppercase tracking-wider mb-2">
                      <Award className="w-3.5 h-3.5" /> Verified Credential
                    </span>
                    <h3 className="text-xl font-extrabold leading-tight drop-shadow-md">{activeModalCert.title}</h3>
                  </div>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-[var(--bg-soft)] border border-[var(--line)] rounded-xl">
                    <span className="text-[var(--ink-soft)] text-[10px] uppercase font-bold tracking-wider block">Penerbit (Issuer)</span>
                    <strong className="text-[var(--ink)] text-xs mt-0.5 block">{activeModalCert.issuer}</strong>
                  </div>
                  <div className="p-3 bg-[var(--bg-soft)] border border-[var(--line)] rounded-xl">
                    <span className="text-[var(--ink-soft)] text-[10px] uppercase font-bold tracking-wider block">Tahun Terbit & ID</span>
                    <strong className="text-[var(--ink)] text-xs mt-0.5 block">{activeModalCert.year} • {activeModalCert.credentialId}</strong>
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[var(--ink)] mb-1">Deskripsi Sertifikat & Keahlian:</h4>
                  <p className="text-xs text-[var(--ink-soft)] leading-relaxed">{activeModalCert.desc}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[var(--ink)] mb-2">Kompetensi Yang Terverifikasi:</h4>
                  <div className="tech-badges">
                    {activeModalCert.skills.map((s) => (
                      <span key={s} className="active-badge font-bold">{s}</span>
                    ))}
                  </div>
                </div>
                <div className="pt-2 flex items-center justify-between">
                  <span className="text-[11px] text-emerald-600 font-bold flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4" /> Kredensial Terverifikasi
                  </span>
                  <button
                    onClick={() => {
                      onTriggerToast(`Menverifikasi Kredensial: ${activeModalCert.credentialId}`);
                      window.open("https://upnvj.ac.id", "_blank");
                    }}
                    className="btn btn-primary text-xs py-2 px-4"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> Verifikasi Kredensial
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
