"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, Sparkle, Eye, FileText, Calendar, MapPin } from "lucide-react";
import { EXPERIENCES } from "@/constants/portfolio-data";
import LightboxModal from "@/components/ui/lightbox-modal";
import SpotlightCard from "@/components/ui/spotlight-card";
import ExperienceDetailModal from "@/components/sections/experience-detail-modal";
import type { ExperienceItem } from "@/types/portfolio";

interface ExperienceSectionProps {
  activeSkillHighlight: string | null;
}

/**
 * Storytelling Work Experience Section (Inspired by Arsaludin reference)
 * - Vertical timeline track with node status indicators & Spotlight card glow
 * - Role & company header with monospace period & location metadata
 * - Contribution bullets with bold inline term highlights
 * - Mini horizontal photo gallery strip (Proof of Work) with captions
 * - ExperienceDetailModal for full role scope, responsibilities, achievements, deliverables & photo captions
 */
export default function ExperienceSection({ activeSkillHighlight }: ExperienceSectionProps) {
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [activeDetailExp, setActiveDetailExp] = useState<ExperienceItem | null>(null);

  // Helper to render bullet text with automatic bold highlights for key terms
  const formatBulletText = (text: string) => {
    const highlightTerms = [
      "SIMAD (Sistem Informasi Manajemen Arsip Digital)",
      "SIMAD",
      "Node.js & Express",
      "Node.js",
      "Express",
      "Audit Logs",
      "PDF metadata extraction",
      "BAST",
      "Berita Acara Serah Terima",
      "GlowPOS",
      "Nuxt 3",
      "Prisma ORM",
      "PostgreSQL",
      "Bento Grid",
      "Figma",
      "REST API",
      "Point of Sale",
    ];

    const regexPattern = new RegExp(`(${highlightTerms.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
    const parts = text.split(regexPattern);

    return parts.map((part, i) => {
      const isMatched = highlightTerms.some((t) => t.toLowerCase() === part.toLowerCase());
      if (isMatched) {
        return (
          <strong key={i} className="text-[var(--ink)] font-bold">
            {part}
          </strong>
        );
      }
      return part;
    });
  };

  return (
    <>
      <section id="experience" className="section soft py-20 relative overflow-hidden">
        {/* Background Mesh Ambient Aura */}
        <div className="pointer-events-none absolute right-10 top-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-600/10 blur-[130px] rounded-full z-0" />

        <div className="wrap relative z-10">
          
          {/* Section Header Line */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-12 border-b border-[var(--line)] pb-6">
            <div>
              <h2 className="h2 mb-1">
                Work <span className="accent">experience</span>.
              </h2>
              <p className="sub text-xs text-[var(--ink-soft)] font-medium">
                Rekam jejak pengalaman profesional, kolaborasi tim, dan bukti dokumen proyek yang pernah dikerjakan.
              </p>
            </div>
            <a
              href="#projects"
              className="text-xs font-bold text-[var(--primary)] hover:text-[var(--primary-dark)] flex items-center gap-1 transition-colors group cursor-pointer"
            >
              <span>View all projects</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Vertical Timeline Layout */}
          <div className="relative border-l-2 border-[var(--line)] pl-6 sm:pl-10 ml-2 sm:ml-4 space-y-10">
            {EXPERIENCES.map((exp: ExperienceItem, idx: number) => {
              const isHighlighted = activeSkillHighlight && exp.skills.some(
                (s) => s.toLowerCase().includes(activeSkillHighlight.toLowerCase())
              );

              const photoGalleries = exp.photoGalleries || (exp.photos || []).map((p, pIdx) => ({
                url: p,
                caption: `Dokumentasi ${exp.company} #${pIdx + 1}`,
              }));

              return (
                <motion.div
                  key={exp.id || idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="relative group"
                >
                  {/* Timeline Dot Indicator */}
                  <span
                    className={`absolute -left-[31px] sm:-left-[47px] top-6 w-3.5 h-3.5 rounded-full transition-all ${
                      exp.isCurrent
                        ? "bg-[var(--primary)] ring-4 ring-indigo-500/20 shadow-lg scale-125"
                        : "bg-slate-400 dark:bg-slate-600 ring-4 ring-[var(--bg)] group-hover:bg-[var(--primary)]"
                    }`}
                  />

                  {/* Spotlight Experience Card Container */}
                  <SpotlightCard glowColor="rgba(99, 102, 241, 0.15)" className="rounded-[28px]">
                    <div className={`p-6 sm:p-8 bg-[var(--card-solid)] border border-[var(--line)] rounded-[28px] shadow-lg transition-all ${isHighlighted ? "highlighted border-[var(--primary)]" : ""}`}>
                      
                      {/* Top Meta Line: Badge & Period */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2 flex-wrap">
                          {exp.badge && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--primary)]/10 border border-[var(--primary)]/20 text-[var(--primary)] text-[11px] font-extrabold">
                              <Sparkle className="w-3 h-3 text-amber-500" /> {exp.badge}
                            </span>
                          )}
                          {exp.isCurrent && (
                            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 text-[10px] font-bold border border-emerald-500/20">
                              Active Role
                            </span>
                          )}
                        </div>
                        <span className="text-xs font-mono font-bold text-[var(--ink-soft)] flex items-center gap-2">
                          <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-[var(--primary)]" /> {exp.period}</span>
                          <span>|</span>
                          <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-[var(--primary)]" /> {exp.location}</span>
                        </span>
                      </div>

                      {/* Role & Company Header */}
                      <h3 className="text-lg sm:text-xl font-extrabold text-[var(--ink)] tracking-tight mb-3">
                        {exp.role} <span className="text-[var(--primary)] font-semibold">@ {exp.company}</span>
                      </h3>

                      {/* Contribution Bullet Points with Inline Highlights */}
                      <ul className="mt-3 space-y-2.5 text-xs sm:text-sm text-[var(--ink-soft)] leading-relaxed list-disc list-inside mb-5">
                        {exp.desc.map((bulletText, bulletIdx) => (
                          <li key={bulletIdx} className="marker:text-[var(--primary)]">
                            <span className="-ml-1 inline">{formatBulletText(bulletText)}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Embedded Proof of Work Photo Strip */}
                      {photoGalleries.length > 0 && (
                        <div className="mt-5 pt-4 border-t border-[var(--line)]">
                          <div className="flex items-center justify-between mb-2.5">
                            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[var(--ink-soft)]">
                              Documentation & Proof of Work
                            </span>
                            <span className="text-[10px] text-[var(--ink-soft)] font-medium">
                              Klik foto untuk memperbesar
                            </span>
                          </div>

                          <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-none">
                            {photoGalleries.map((item, pIdx) => (
                              <div
                                key={pIdx}
                                onClick={() => setLightboxSrc(item.url)}
                                className="group/img flex-none w-28 h-18 rounded-xl overflow-hidden border border-[var(--line)] bg-slate-900 cursor-pointer shadow-sm hover:border-[var(--primary)] transition-all relative"
                              >
                                <img
                                  src={item.url}
                                  alt={item.caption}
                                  className="w-full h-full object-cover group-hover/img:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                                  <span className="text-[10px] text-white font-bold bg-slate-950/80 px-2.5 py-0.5 rounded-full backdrop-blur-md border border-white/20 flex items-center gap-1">
                                    <Eye className="w-3 h-3" /> Inspect
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Footer Actions: Tech Stack Badges + View Full Experience Detail Trigger */}
                      <div className="mt-5 pt-4 border-t border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="tech-badges">
                          {exp.skills.map((s) => {
                            const match = activeSkillHighlight && s.toLowerCase().includes(activeSkillHighlight.toLowerCase());
                            return (
                              <span key={s} className={match ? "active-badge" : ""}>
                                {s}
                              </span>
                            );
                          })}
                        </div>

                        <button
                          onClick={() => setActiveDetailExp(exp)}
                          className="btn btn-primary py-2 px-4 text-xs font-bold shadow-md flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>Detail & Laporan Lengkap</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Lightbox for individual enlarged photos */}
      <LightboxModal
        src={lightboxSrc}
        alt="Dokumentasi Pengalaman Kerja"
        onClose={() => setLightboxSrc(null)}
      />

      {/* Experience Detail Modal for full breakdown & photo captions */}
      <ExperienceDetailModal
        experience={activeDetailExp}
        onClose={() => setActiveDetailExp(null)}
      />
    </>
  );
}


