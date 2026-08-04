"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  X, GraduationCap, Building2, MapPin, Sparkles,
  ShieldCheck, Download, Copy,
} from "lucide-react";
import { getPersonalData } from "@/constants/portfolio-data";
import { copyToClipboard } from "@/lib/utils";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "@/components/icons/social-icons";
import type { Language } from "@/types/portfolio";

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onTriggerToast: (msg: string) => void;
}

/**
 * Full-screen profile popup with:
 * - High-res portrait photo
 * - Detailed bio & expertise
 * - Social links & quick actions
 */
export default function ProfileModal({
  isOpen,
  onClose,
  lang,
  onTriggerToast,
}: ProfileModalProps) {
  const personalData = getPersonalData(lang);

  const handleCopyEmail = async () => {
    await copyToClipboard(personalData.email);
    onTriggerToast("Email berhasil disalin ke clipboard!");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="modal-overlay"
        >
          <motion.div
            initial={{ scale: 0.92, y: 10 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.92, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            className="modal-box max-w-4xl overflow-hidden shadow-2xl border border-[var(--line)] p-0"
          >
            <button onClick={onClose} className="modal-close z-30 top-4 right-4">
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-col md:flex-row w-full min-h-[520px]">
              {/* Left: Portrait Photo */}
              <div className="w-full md:w-5/12 bg-gradient-to-b from-slate-950 via-indigo-950 to-slate-950 p-6 flex flex-col justify-between items-center text-center relative overflow-hidden flex-none">
                <div className="w-full flex justify-start mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full text-[10px] font-extrabold uppercase tracking-wider backdrop-blur-md">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
                    Available for Hire
                  </span>
                </div>

                <div className="relative w-full aspect-[3/4] max-w-[280px] rounded-2xl overflow-hidden border-2 border-indigo-500/30 shadow-2xl my-auto group">
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1200"
                    alt="Zacky Farel Muhammad"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-3">
                    <span className="text-[11px] font-bold text-white/90 drop-shadow">
                      Zacky Farel Muhammad
                    </span>
                  </div>
                </div>

                <div className="w-full mt-4 pt-3 border-t border-white/10 text-center">
                  <div className="text-[11px] font-extrabold text-indigo-300 uppercase tracking-widest flex items-center justify-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-400" /> Verified Developer
                  </div>
                </div>
              </div>

              {/* Right: Profile Info */}
              <div className="w-full md:w-7/12 p-6 sm:p-8 space-y-5 bg-[var(--card-solid)] flex flex-col justify-between">
                <div>
                  <div className="eyebrow mb-1">PROFILE OVERVIEW</div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--ink)] leading-tight">
                    Zacky Farel{" "}
                    <span className="font-serif-luxury italic font-normal text-[var(--primary)]">
                      Muhammad
                    </span>
                  </h2>
                  <p className="text-xs sm:text-sm text-[var(--primary)] font-bold mt-1">
                    S1 Sistem Informasi • UPN &quot;Veteran&quot; Jakarta (Semester 6)
                  </p>
                </div>

                {/* Quick Summary Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                  <div className="p-2.5 bg-[var(--bg-soft)] border border-[var(--line)] rounded-xl flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-[var(--primary)] flex-none" />
                    <div>
                      <span className="text-[9px] text-[var(--ink-soft)] uppercase font-bold block">Pendidikan</span>
                      <strong className="text-[var(--ink)] text-[11px] block">S1 Sisfo UPNVJ</strong>
                    </div>
                  </div>
                  <div className="p-2.5 bg-[var(--bg-soft)] border border-[var(--line)] rounded-xl flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-amber-600 flex-none" />
                    <div>
                      <span className="text-[9px] text-[var(--ink-soft)] uppercase font-bold block">Peminatan</span>
                      <strong className="text-[var(--ink)] text-[11px] block">Enterprise System</strong>
                    </div>
                  </div>
                  <div className="p-2.5 bg-[var(--bg-soft)] border border-[var(--line)] rounded-xl flex items-center gap-2 col-span-2 sm:col-span-1">
                    <MapPin className="w-4 h-4 text-indigo-600 flex-none" />
                    <div>
                      <span className="text-[9px] text-[var(--ink-soft)] uppercase font-bold block">Domisili</span>
                      <strong className="text-[var(--ink)] text-[11px] block">Bekasi/Jakarta</strong>
                    </div>
                  </div>
                </div>

                {/* Bio */}
                <div>
                  <h4 className="text-xs font-extrabold text-[var(--ink)] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[var(--primary)]" /> Ringkasan Profil & Dedikasi
                  </h4>
                  <p className="text-xs text-[var(--ink-soft)] leading-relaxed font-medium">
                    Mahasiswa Sistem Informasi semester 6 UPN &quot;Veteran&quot; Jakarta dengan spesialisasi
                    perancangan arsitektur enterprise, pemodelan proses bisnis (BPMN 2.0), analisis
                    data (CRISP-DM), serta Fullstack Web Development. Berpengalaman membangun sistem
                    arsip digital terenkripsi (SIMAD LPDB-KUMKM) hingga aplikasi POS salon komersial
                    (GlowPOS).
                  </p>
                </div>

                {/* Expertise Pills */}
                <div>
                  <h4 className="text-xs font-extrabold text-[var(--ink)] uppercase tracking-wider mb-1.5">
                    Fokus Keahlian & Teknologi:
                  </h4>
                  <div className="tech-badges">
                    {["Next.js", "React.js", "Nuxt 3", "Node.js", "Prisma", "BPMN 2.0", "CRISP-DM", "MySQL", "Tailwind"].map((tech) => (
                      <span key={tech} className="active-badge font-bold text-[11px] py-1 px-2.5">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="pt-3 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <a href={personalData.github} target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-[var(--bg-soft)] border border-[var(--line)] text-[var(--ink-soft)] hover:text-[var(--primary)] transition-colors">
                      <GithubIcon className="w-4 h-4" />
                    </a>
                    <a href={personalData.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-[var(--bg-soft)] border border-[var(--line)] text-[var(--ink-soft)] hover:text-[var(--primary)] transition-colors">
                      <LinkedinIcon className="w-4 h-4" />
                    </a>
                    <a href={personalData.instagram} target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-[var(--bg-soft)] border border-[var(--line)] text-[var(--ink-soft)] hover:text-[var(--primary)] transition-colors">
                      <InstagramIcon className="w-4 h-4" />
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={handleCopyEmail} className="btn btn-outline text-xs py-2 px-3">
                      <Copy className="w-3.5 h-3.5" /> Salin Email
                    </button>
                    <a href="/resume.pdf" download className="btn btn-primary text-xs py-2 px-3.5 shadow-md">
                      <Download className="w-3.5 h-3.5" /> Unduh CV
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
