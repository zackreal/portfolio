"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, MapPin, CheckCircle2, FileCheck, Layers, Eye, Award } from "lucide-react";
import type { ExperienceItem } from "@/types/portfolio";
import LightboxModal from "@/components/ui/lightbox-modal";

interface ExperienceDetailModalProps {
  experience: ExperienceItem | null;
  onClose: () => void;
}

/**
 * Sleek, Executive & Professional Experience Detail Modal
 * - Clean typography hierarchy without visual clutter
 * - Clear 2-column layout: Overview & Scope on left, Documentation Gallery on right
 * - Subtle glassmorphic styling matching enterprise standards
 */
export default function ExperienceDetailModal({ experience, onClose }: ExperienceDetailModalProps) {
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  if (!experience) return null;

  const photoGalleries = experience.photoGalleries || (experience.photos || []).map((p, idx) => ({
    url: p,
    caption: `Dokumentasi ${experience.company} #${idx + 1}`,
  }));

  return (
    <>
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        >
          <motion.div
            initial={{ scale: 0.95, y: 15 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 15 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[88vh] bg-[var(--card-solid)] border border-[var(--line)] rounded-[24px] shadow-2xl overflow-hidden flex flex-col my-auto"
          >
            {/* Executive Header */}
            <div className="p-6 sm:p-7 border-b border-[var(--line)] bg-[var(--bg-soft)]/60 relative flex items-start justify-between gap-4">
              <div className="space-y-1.5 pr-8">
                <div className="flex items-center gap-2 flex-wrap">
                  {experience.badge && (
                    <span className="px-3 py-0.5 rounded-full bg-[var(--primary)]/10 text-[var(--primary)] border border-[var(--primary)]/20 text-[11px] font-extrabold">
                      {experience.badge}
                    </span>
                  )}
                  {experience.isCurrent && (
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 text-[10px] font-bold border border-emerald-500/20">
                      Active Role
                    </span>
                  )}
                </div>

                <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--ink)] tracking-tight">
                  {experience.role} <span className="text-[var(--primary)] font-normal font-serif-luxury italic">@ {experience.company}</span>
                </h2>

                <div className="flex items-center gap-3 text-xs text-[var(--ink-soft)] font-medium pt-0.5 flex-wrap">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[var(--primary)]" /> {experience.period}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[var(--primary)]" /> {experience.location}
                  </span>
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={onClose}
                className="p-2 rounded-full bg-[var(--card)] border border-[var(--line)] text-[var(--ink-soft)] hover:text-[var(--ink)] hover:border-[var(--primary)]/40 transition cursor-pointer flex-none"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body Container (2 Columns) */}
            <div className="p-6 sm:p-7 overflow-y-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* LEFT COLUMN: Overview, Responsibilities, Deliverables */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Full Description */}
                {experience.fullDesc && (
                  <div>
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-[var(--primary)] mb-2">
                      Overview & Ruang Lingkup Peran
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--ink-soft)] leading-relaxed font-medium">
                      {experience.fullDesc}
                    </p>
                  </div>
                )}

                {/* Key Responsibilities */}
                {experience.responsibilities && (
                  <div>
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-[var(--primary)] mb-2.5">
                      Tanggung Jawab Utama
                    </h3>
                    <ul className="space-y-2">
                      {experience.responsibilities.map((resp, idx) => (
                        <li key={idx} className="p-3 rounded-xl bg-[var(--bg-soft)] border border-[var(--line)] text-xs text-[var(--ink)] font-medium leading-relaxed flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[var(--primary)] flex-none mt-0.5" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Achievements & Impact */}
                {experience.achievements && (
                  <div>
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-[var(--primary)] mb-2.5">
                      Pencapaian & Dampak Terukur
                    </h3>
                    <div className="space-y-2">
                      {experience.achievements.map((ach, idx) => (
                        <div key={idx} className="p-3 rounded-xl bg-[var(--bg-soft)] border border-[var(--line)] text-xs font-semibold text-[var(--ink)]">
                          {ach}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Key Deliverables */}
                {experience.deliverables && (
                  <div>
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-[var(--primary)] mb-2">
                      Deliverables Utama
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {experience.deliverables.map((deliv, idx) => (
                        <div key={idx} className="p-2.5 rounded-lg bg-[var(--card)] border border-[var(--line)] text-xs font-bold text-[var(--ink)] flex items-center gap-2">
                          <FileCheck className="w-3.5 h-3.5 text-[var(--primary)] flex-none" />
                          <span>{deliv}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tech Stack */}
                <div>
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[var(--primary)] mb-2">
                    Teknologi & Metodologi
                  </h3>
                  <div className="tech-badges">
                    {experience.skills.map((s) => (
                      <span key={s} className="active-badge font-bold">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* RIGHT COLUMN: Proof of Work Documentation Gallery */}
              <div className="lg:col-span-5 space-y-4">
                <div className="p-4 rounded-2xl bg-[var(--bg-soft)] border border-[var(--line)] space-y-3">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[var(--ink)]">
                    Galeri Dokumentasi Kerja
                  </h3>

                  <div className="space-y-3">
                    {photoGalleries.map((item, idx) => (
                      <div
                        key={idx}
                        onClick={() => setLightboxSrc(item.url)}
                        className="group cursor-pointer rounded-xl overflow-hidden border border-[var(--line)] bg-slate-950 transition-all hover:border-[var(--primary)]"
                      >
                        <div className="relative h-36 w-full overflow-hidden">
                          <img
                            src={item.url}
                            alt={item.caption}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <span className="px-3 py-1 bg-slate-950/80 backdrop-blur-md rounded-full text-white text-[10px] font-bold border border-white/20 flex items-center gap-1">
                              <Eye className="w-3 h-3" /> Perbesar
                            </span>
                          </div>
                        </div>
                        <div className="p-2.5 text-[11px] text-[var(--ink-soft)] font-medium leading-normal bg-[var(--card)] border-t border-[var(--line)]">
                          {item.caption}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Lightbox for full photo preview */}
      <LightboxModal
        src={lightboxSrc}
        alt="Dokumentasi Pengalaman Kerja"
        onClose={() => setLightboxSrc(null)}
      />
    </>
  );
}
