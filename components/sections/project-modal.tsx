"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Layers, Workflow, FileText, Monitor, Tablet, Smartphone, ChevronLeft, ChevronRight } from "lucide-react";
import type { ProjectItem, ModalTab, DeviceFrame } from "@/types/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

/**
 * Enhanced project detail modal with 3 tabs:
 * - Overview: Multi-photo slider + device frame toggle + full description + tech stack
 * - Architecture: System workflow steps
 * - Case Study: Problem → Solution → Impact
 *
 * Includes interactive photo carousel slider (arrows + thumbnail dots) & device frame preview toggle (Desktop/Tablet/Mobile).
 */
export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [modalTab, setModalTab] = useState<ModalTab>("overview");
  const [deviceFrame, setDeviceFrame] = useState<DeviceFrame>("desktop");
  const [activePhotoIndex, setActivePhotoIndex] = useState<number>(0);

  if (!project) return null;

  const photos = project.images && project.images.length > 0 ? project.images : [project.image];
  const currentPhoto = photos[activePhotoIndex] || project.image;

  const handlePrevPhoto = () => {
    setActivePhotoIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const handleNextPhoto = () => {
    setActivePhotoIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  const tabs: { id: ModalTab; label: string; icon: React.ReactNode }[] = [
    { id: "overview", label: "Overview", icon: <Layers className="w-3.5 h-3.5" /> },
    { id: "architecture", label: "Architecture", icon: <Workflow className="w-3.5 h-3.5" /> },
    { id: "casestudy", label: "Case Study", icon: <FileText className="w-3.5 h-3.5" /> },
  ];

  const deviceButtons: { id: DeviceFrame; icon: React.ReactNode; label: string }[] = [
    { id: "desktop", icon: <Monitor className="w-4 h-4" />, label: "Desktop" },
    { id: "tablet", icon: <Tablet className="w-4 h-4" />, label: "Tablet" },
    { id: "mobile", icon: <Smartphone className="w-4 h-4" />, label: "Mobile" },
  ];

  return (
    <AnimatePresence>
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
          className="modal-box"
        >
          <button onClick={onClose} className="modal-close z-30">
            <X className="w-4 h-4" />
          </button>

          {/* Tab Navigation */}
          <div className="flex border-b border-[var(--line)] px-6 pt-4 gap-4 bg-[var(--bg-soft)] pr-12">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setModalTab(tab.id)}
                className={`pb-3 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border-b-2 ${
                  modalTab === tab.id
                    ? "border-[var(--primary)] text-[var(--primary)]"
                    : "border-transparent text-[var(--ink-soft)] hover:text-[var(--ink)]"
                }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>

          {/* Overview Tab */}
          {modalTab === "overview" && (
            <>
              {/* Top Photo Header Container with Slider Controls */}
              <div className="modal-thumb relative group min-h-[260px]" style={{ background: project.gradient }}>
                
                {/* Device Frame Wrapper & Photo */}
                <div className={`w-full h-full flex items-center justify-center device-${deviceFrame}`}>
                  <motion.img 
                    key={currentPhoto}
                    initial={{ opacity: 0.4, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    src={currentPhoto} 
                    alt={`${project.title} - photo ${activePhotoIndex + 1}`} 
                  />
                </div>

                {/* Left & Right Slide Arrows (If multiple photos exist) */}
                {photos.length > 1 && (
                  <>
                    <button
                      onClick={handlePrevPhoto}
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-950/80 text-white backdrop-blur-md border border-white/20 hover:bg-indigo-600 transition z-20 cursor-pointer shadow-xl"
                      title="Foto sebelumnya"
                      aria-label="Previous photo"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleNextPhoto}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-950/80 text-white backdrop-blur-md border border-white/20 hover:bg-indigo-600 transition z-20 cursor-pointer shadow-xl"
                      title="Foto selanjutnya"
                      aria-label="Next photo"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                {/* Bottom Control Bar: Photo Dots + Device Frame Toggle */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-slate-900/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 flex items-center gap-4 text-white z-20 shadow-2xl">
                  
                  {/* Photo Dots Indicator */}
                  {photos.length > 1 && (
                    <div className="flex items-center gap-1.5 pr-2 border-r border-white/20">
                      {photos.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActivePhotoIndex(idx)}
                          className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                            activePhotoIndex === idx ? "w-4 bg-indigo-400" : "w-2 bg-white/40 hover:bg-white/70"
                          }`}
                          title={`Lihat foto ${idx + 1}`}
                          aria-label={`Go to photo ${idx + 1}`}
                        />
                      ))}
                    </div>
                  )}

                  {/* Device Frame Buttons */}
                  <div className="flex items-center gap-1.5">
                    {deviceButtons.map((dev) => (
                      <button
                        key={dev.id}
                        onClick={() => setDeviceFrame(dev.id)}
                        className={`p-1 rounded hover:bg-white/20 transition cursor-pointer ${
                          deviceFrame === dev.id ? "text-indigo-400 font-bold bg-white/10" : "text-white/70"
                        }`}
                        title={`Tampilan ${dev.label}`}
                      >
                        {dev.icon}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="modal-body">
                <span className="text-xs font-bold text-[var(--primary)] uppercase tracking-wider block mb-1">
                  {project.subtitle}
                </span>
                <h3>{project.title}</h3>
                <p>{project.fullDesc}</p>
                <div className="tech-label">&lt;/&gt; Technologies Used</div>
                <div className="tech-badges">
                  {project.tags.map((t) => <span key={t}>{t}</span>)}
                </div>
              </div>
            </>
          )}

          {/* Architecture Tab */}
          {modalTab === "architecture" && (
            <div className="modal-body space-y-4">
              <span className="text-xs font-bold text-[var(--primary)] uppercase tracking-wider block">
                SYSTEM ARCHITECTURE & EXECUTION FLOW
              </span>
              <h3>{project.title}</h3>
              <div className="space-y-3 pt-1">
                <div className="text-xs font-bold text-[var(--ink)]">Alur Eksekusi Sistem (Execution Flow):</div>
                <div className="space-y-2">
                  {project.workflow.map((step, idx) => (
                    <div key={idx} className="p-3 bg-[var(--bg-soft)] border border-[var(--line)] rounded-xl text-xs font-semibold text-[var(--ink)] flex items-center gap-3">
                      <span className="w-5 h-5 rounded-full bg-[var(--primary)] text-white flex items-center justify-center font-bold text-[10px] flex-none">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-3.5 bg-indigo-50/50 border border-indigo-100 dark:border-indigo-900/30 rounded-xl text-xs text-indigo-900 dark:text-indigo-200 font-medium leading-relaxed">
                <strong>Enterprise Note:</strong> Arsitektur teruji menggunakan modul ekstraksi otomatis, keamanan jejak audit, dan pemisahan lapisan terenkripsi.
              </div>
            </div>
          )}

          {/* Case Study Tab */}
          {modalTab === "casestudy" && (
            <div className="modal-body space-y-3">
              <span className="text-xs font-bold text-[var(--primary)] uppercase tracking-wider block">
                CASE STUDY & MEASURABLE IMPACT
              </span>
              <h3>{project.title}</h3>
              <div className="space-y-3 text-xs">
                <div className="p-3.5 bg-rose-50/50 border border-rose-100 dark:border-rose-900/30 rounded-xl text-rose-950 dark:text-rose-200">
                  <strong className="text-rose-700 dark:text-rose-400 font-bold block mb-1">Problem Statement:</strong>
                  {project.problem}
                </div>
                <div className="p-3.5 bg-blue-50/50 border border-blue-100 dark:border-blue-900/30 rounded-xl text-blue-950 dark:text-blue-200">
                  <strong className="text-blue-700 dark:text-blue-400 font-bold block mb-1">Engineering Solution:</strong>
                  {project.solution}
                </div>
                <div className="p-3.5 bg-emerald-50/50 border border-emerald-100 dark:border-emerald-900/30 rounded-xl text-emerald-950 dark:text-emerald-200">
                  <strong className="text-emerald-700 dark:text-emerald-400 font-bold block mb-1">Measurable Impact:</strong>
                  {project.impact}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
