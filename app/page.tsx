"use client";

import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useScrollProgress } from "@/hooks/use-scroll-progress";
import type { ThemeMode, Language, ProjectItem } from "@/types/portfolio";

// Layout
import GreetingScreen from "@/components/GreetingScreen";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";

// Sections
import HeroSection from "@/components/sections/hero-section";
import AboutSection from "@/components/sections/about-section";
import ArchitectureBanner from "@/components/sections/architecture-banner";
import ExperienceSection from "@/components/sections/experience-section";
import ProjectsSection from "@/components/sections/projects-section";
import ProjectModal from "@/components/sections/project-modal";
import TestimonialsSection from "@/components/sections/testimonials-section";
import ContactSection from "@/components/sections/contact-section";
import ProfileModal from "@/components/sections/profile-modal";

// UI Components
import ToastNotification from "@/components/ui/toast-notification";
import FloatingAudioPlayer from "@/components/ui/floating-audio-player";

/**
 * Main portfolio page — thin composition layer.
 * All section logic lives inside each component.
 * This file only manages cross-cutting shared state.
 */
export default function Portfolio() {
  const [isLoading, setIsLoading] = useState(true);
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [lang, setLang] = useState<Language>("ID");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeSkillHighlight, setActiveSkillHighlight] = useState<string | null>(null);
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);
  const [activeModalProfile, setActiveModalProfile] = useState(false);
  const { showToTop } = useScrollProgress();

  // Sync theme with HTML attribute
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Scroll reveal observer for top-level elements
  useEffect(() => {
    if (isLoading) return;
    const els = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in-view"); }),
      { threshold: 0.05 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isLoading]);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const scheduleMeeting = () => {
    triggerToast("Membuka slot diskusi 15 menit (Calendly)...");
    setTimeout(() => window.open("https://calendly.com", "_blank"), 600);
  };

  return (
    <>
      {/* Preloader */}
      <AnimatePresence mode="wait">
        {isLoading && <GreetingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {/* Global Toast */}
      <ToastNotification message={toastMessage} />

      <div className="min-h-screen">
        {/* Navigation */}
        <Navbar
          theme={theme}
          lang={lang}
          onToggleTheme={() => setTheme(theme === "light" ? "dark" : "light")}
          onToggleLang={() => setLang(lang === "ID" ? "EN" : "ID")}
          onTriggerToast={triggerToast}
        />

        {/* Sections */}
        <HeroSection
          lang={lang}
          onOpenProfile={() => setActiveModalProfile(true)}
          onScheduleMeeting={scheduleMeeting}
        />

        <AboutSection
          lang={lang}
          activeSkillHighlight={activeSkillHighlight}
          onSkillHighlight={setActiveSkillHighlight}
          onScheduleMeeting={scheduleMeeting}
          onTriggerToast={triggerToast}
        />

        <ArchitectureBanner />

        <ExperienceSection activeSkillHighlight={activeSkillHighlight} />

        <ProjectsSection
          activeSkillHighlight={activeSkillHighlight}
          onOpenModal={(p: ProjectItem) => setActiveModalProject(p)}
        />

        <TestimonialsSection />

        <ContactSection
          lang={lang}
          onTriggerToast={triggerToast}
          onScheduleMeeting={scheduleMeeting}
        />

        <Footer />

        {/* Floating Audio Player (NEW) */}
        <FloatingAudioPlayer />

        {/* Back to Top */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className={`to-top ${showToTop ? "show" : ""}`}
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {activeModalProject && (
          <ProjectModal
            project={activeModalProject}
            onClose={() => setActiveModalProject(null)}
          />
        )}
      </AnimatePresence>

      <ProfileModal
        isOpen={activeModalProfile}
        onClose={() => setActiveModalProfile(false)}
        lang={lang}
        onTriggerToast={triggerToast}
      />
    </>
  );
}
