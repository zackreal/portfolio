"use client";

import { useState, useEffect } from "react";
import { ChevronRight, ChevronLeft, ChevronDown, Sparkle, MessageSquare } from "lucide-react";
import { PROJECTS, PROJECT_FILTERS } from "@/constants/portfolio-data";
import EmojiReactionBar from "@/components/ui/emoji-reaction-bar";
import CommentDrawer from "@/components/ui/comment-drawer";
import SpotlightCard from "@/components/ui/spotlight-card";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectCardImageSliderProps {
  project: ProjectItem;
  onOpenModal: (project: ProjectItem) => void;
}

function ProjectCardImageSlider({ project, onOpenModal }: ProjectCardImageSliderProps) {
  const photos = project.images && project.images.length > 0 ? project.images : [project.image];
  const [activeIdx, setActiveIdx] = useState(0);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  return (
    <div
      onClick={() => onOpenModal(project)}
      className="bento-thumb h-52 relative overflow-hidden rounded-t-[28px] group cursor-pointer"
      style={{ background: project.gradient }}
    >
      {/* Photo Preview */}
      <img
        src={photos[activeIdx]}
        alt={`${project.title} - photo ${activeIdx + 1}`}
        className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
      />

      {/* Badge Top Left */}
      <span className="bento-badge-live z-10">
        <Sparkle className="w-3 h-3 text-amber-300" /> {project.badge}
      </span>

      {/* Arrow Controls */}
      {photos.length > 1 && (
        <>
          <button
            onClick={handlePrev}
            className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-slate-950/80 text-white backdrop-blur-md border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-indigo-600 z-20 cursor-pointer shadow-lg"
            aria-label="Previous photo"
            title="Foto sebelumnya"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-slate-950/80 text-white backdrop-blur-md border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-indigo-600 z-20 cursor-pointer shadow-lg"
            aria-label="Next photo"
            title="Foto selanjutnya"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </>
      )}

      {/* Bottom Indicator Dots */}
      {photos.length > 1 && (
        <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-950/60 backdrop-blur-md border border-white/10 z-20">
          {photos.map((_, idx) => (
            <button
              key={idx}
              onClick={(e) => {
                e.stopPropagation();
                setActiveIdx(idx);
              }}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeIdx === idx ? "w-4 bg-white" : "w-1.5 bg-white/40 hover:bg-white/70"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

interface ProjectsSectionProps {
  activeSkillHighlight: string | null;
  onOpenModal: (project: ProjectItem) => void;
}

/**
 * Featured works section with:
 * - Category filter pills
 * - 3-Column responsive showcase grid
 * - Interactive multi-photo slider per card
 * - Spotlight card glow effect
 * - Emoji reaction bar & comment drawer per card
 */
export default function ProjectsSection({ activeSkillHighlight, onOpenModal }: ProjectsSectionProps) {
  const [projectFilter, setProjectFilter] = useState("all");
  const [visibleProjectLimit, setVisibleProjectLimit] = useState(4);
  const [commentDrawer, setCommentDrawer] = useState<{ open: boolean; title: string }>({ open: false, title: "" });

  const categoryFilteredProjects = projectFilter === "all"
    ? PROJECTS
    : PROJECTS.filter((p) => p.cat === projectFilter);
  const displayedProjects = categoryFilteredProjects.slice(0, visibleProjectLimit);

  // Scroll reveal
  useEffect(() => {
    const els = document.querySelectorAll("#projects .reveal");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in-view"); }),
      { threshold: 0.05 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [projectFilter, visibleProjectLimit]);

  return (
    <>
      <section id="projects" className="section soft">
        <div className="wrap proj-head reveal">
          <h2 className="h2">
            Showcase of <span className="accent">my best works</span>.
          </h2>
          <p className="sub">
            Kumpulan produk digital dan ekosistem enterprise buatan Zacky, disajikan dalam antarmuka modular berstandar industri.
          </p>

          <div className="filter-row">
            {PROJECT_FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setProjectFilter(f.id)}
                className={`filter-btn ${projectFilter === f.id ? "active" : ""}`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="wrap">
          {/* 3-Column Showcase Grid identical to arsaludin.my.id reference */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {displayedProjects.map((p) => {
              const isHighlighted = activeSkillHighlight && p.tags.some(
                (t) => t.toLowerCase().includes(activeSkillHighlight.toLowerCase())
              );

              return (
                <SpotlightCard
                  key={p.id}
                  className={`bento-card flex flex-col justify-between reveal in-view ${isHighlighted ? "highlighted" : ""}`}
                  glowColor="rgba(99, 102, 241, 0.14)"
                >
                  <div className="flex-1 flex flex-col">
                    {/* Interactive Multi-Photo Carousel Slider */}
                    <ProjectCardImageSlider project={p} onOpenModal={onOpenModal} />

                    {/* Card Content Body */}
                    <div
                      onClick={() => onOpenModal(p)}
                      className="bento-body p-6 flex-1 flex flex-col justify-between cursor-pointer"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-[10px] font-extrabold uppercase text-[var(--primary)] tracking-wider">
                            {p.subtitle}
                          </span>
                          <ChevronRight className="w-4 h-4 text-[var(--ink-soft)]" />
                        </div>
                        <h3 className="bento-title text-base font-extrabold text-[var(--ink)] mb-2 line-clamp-1">{p.title}</h3>
                        <p className="bento-desc text-xs text-[var(--ink-soft)] line-clamp-2 mb-4 leading-relaxed">{p.desc}</p>
                      </div>

                      {/* Tech Stack Badges */}
                      <div className="tech-badges">
                        {p.tags.map((t) => {
                          const match = activeSkillHighlight && t.toLowerCase().includes(activeSkillHighlight.toLowerCase());
                          return <span key={t} className={`text-[11px] py-1 px-2.5 ${match ? "active-badge" : ""}`}>{t}</span>;
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Social Engagement Bottom Footer Bar (Identical to reference screenshot) */}
                  <div className="flex items-center justify-between px-5 py-3 border-t border-[var(--line)] bg-[var(--bg-soft)]/50 rounded-b-[28px]">
                    <div className="flex items-center gap-3">
                      <EmojiReactionBar itemId={p.id} />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setCommentDrawer({ open: true, title: p.title });
                        }}
                        className="flex items-center gap-1.5 text-xs font-bold text-[var(--ink-soft)] hover:text-[var(--primary)] transition cursor-pointer"
                        title="Lihat komentar"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>2</span>
                      </button>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setCommentDrawer({ open: true, title: p.title });
                      }}
                      className="p-1.5 rounded-lg bg-[var(--card-solid)] border border-[var(--line)] text-[var(--ink-soft)] hover:text-[var(--primary)] hover:border-[var(--primary)]/40 transition cursor-pointer"
                      title="Buka panel diskusi"
                      aria-label="Open comments panel"
                    >
                      <MessageSquare className="w-4 h-4" />
                    </button>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>

          {categoryFilteredProjects.length > visibleProjectLimit && (
            <div className="text-center mt-10">
              <button
                onClick={() => setVisibleProjectLimit((prev) => prev + 4)}
                className="btn btn-outline py-3 px-8 shadow-md flex items-center gap-2 mx-auto cursor-pointer"
              >
                <span>Lihat Proyek Lainnya ({categoryFilteredProjects.length - visibleProjectLimit} tersisa)</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Comment Drawer */}
      <CommentDrawer
        isOpen={commentDrawer.open}
        onClose={() => setCommentDrawer({ open: false, title: "" })}
        projectTitle={commentDrawer.title}
      />
    </>
  );
}
