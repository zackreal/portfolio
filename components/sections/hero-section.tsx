"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  FolderGit2, Calendar, Workflow, Sparkles,
  Coffee, Zap, Headphones, MapPin, CheckCircle2, Award, Layers
} from "lucide-react";
import { useTypewriter } from "@/hooks/use-typewriter";
import { useTilt } from "@/hooks/use-tilt";
import { TYPEWRITER_ROLES, DEV_MOODS, getPersonalData } from "@/constants/portfolio-data";
import type { Language } from "@/types/portfolio";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "@/components/icons/social-icons";
import SpotlightCard from "@/components/ui/spotlight-card";

const MOOD_ICONS = { Coffee, Zap, Headphones, MapPin } as Record<string, React.FC<{ className?: string }>>;

interface HeroSectionProps {
  lang: Language;
  onOpenProfile: () => void;
  onScheduleMeeting: () => void;
}

/**
 * Compact, modern, side-by-side Split Hero Banner
 * - Left: High-end headline, typewriter role, short bio, CTAs & social links
 * - Right: Sleek 3D tilt profile card with HD modal trigger
 * - Bottom: Clean 4-card quick stats horizontal bar
 */
export default function HeroSection({ lang, onOpenProfile, onScheduleMeeting }: HeroSectionProps) {
  const roleText = useTypewriter(TYPEWRITER_ROLES);
  const { tiltStyle, handleMouseMove: handleCardMouseMove, handleMouseLeave: handleCardMouseLeave } = useTilt(10);
  const personalData = getPersonalData(lang);

  const [moodIdx, setMoodIdx] = useState(0);

  // Animated stat values
  const [statCounts, setStatCounts] = useState({ semester: 0, projects: 0, skills: 0, satisfaction: 0 });
  const [statsAnimated, setStatsAnimated] = useState(false);

  const CurrentMoodIcon = MOOD_ICONS[DEV_MOODS[moodIdx].icon] || Coffee;

  // Stat counter animation on scroll into view
  useEffect(() => {
    if (statsAnimated) return;
    const el = document.getElementById("statsGrid");
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStatsAnimated(true);
          let curSem = 0, curProj = 0, curSkill = 0, curSat = 0;
          const timer = setInterval(() => {
            let done = true;
            if (curSem < 6) { curSem += 1; done = false; }
            if (curProj < 6) { curProj += 1; done = false; }
            if (curSkill < 16) { curSkill += 1; done = false; }
            if (curSat < 100) { curSat += 5; done = false; }
            setStatCounts({
              semester: Math.min(curSem, 6),
              projects: Math.min(curProj, 6),
              skills: Math.min(curSkill, 16),
              satisfaction: Math.min(curSat, 100),
            });
            if (done) clearInterval(timer);
          }, 30);
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [statsAnimated]);

  return (
    <section id="home" className="hero relative overflow-hidden pt-28 pb-12">
      {/* Background Radial Glow */}
      <div className="pointer-events-none absolute left-1/3 top-1/4 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[300px] bg-indigo-600/12 blur-[120px] rounded-full animate-pulse z-0" />

      <div className="wrap relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* LEFT COLUMN: Main Headline, Bio, CTAs */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Status Badge & Mood Pill */}
            <div className="flex items-center gap-2 flex-wrap">
              <div className="badge-status">
                <span className="dot animate-ping" />
                Tersedia untuk proyek enterprise & magang
              </div>
              <button
                onClick={() => setMoodIdx((prev) => (prev + 1) % DEV_MOODS.length)}
                className="dev-mood-chip cursor-pointer"
                title="Klik untuk melihat fakta/mood Zacky!"
              >
                <CurrentMoodIcon className="w-3.5 h-3.5 flex-none text-indigo-400" />
                <span>{DEV_MOODS[moodIdx].text}</span>
              </button>
            </div>

            <div className="eyebrow text-xs font-extrabold uppercase tracking-widest text-[var(--primary)]">
              HELLO, I AM
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[var(--ink)] leading-[1.08]">
              Zacky Farel<br />
              <span className="grad-serif italic font-normal text-[var(--primary)] font-serif-luxury">Muhammad.</span>
            </h1>

            {/* Typewriter Role Subtitle */}
            <div className="role text-sm sm:text-base text-[var(--primary)] font-extrabold flex items-center gap-1">
              <span>{roleText}</span>
              <span className="cursor-blink" />
            </div>

            {/* Bio Description */}
            <p className="desc text-xs sm:text-sm text-[var(--ink-soft)] max-w-lg leading-relaxed font-medium">
              Mahasiswa S1 Sistem Informasi UPN &quot;Veteran&quot; Jakarta. Membangun aplikasi web enterprise yang fungsional, terstruktur dengan BPMN 2.0, serta berfokus pada pengalaman pengguna yang responsif.
            </p>

            {/* Action CTAs */}
            <div className="btn-row flex items-center gap-3 flex-wrap pt-1">
              <a href="#projects" className="btn btn-primary py-2.5 px-5 text-xs shadow-xl flex items-center gap-2">
                <FolderGit2 className="w-4 h-4" /> Lihat Proyek
              </a>
              <Link href="/architecture" className="btn btn-outline py-2.5 px-5 text-xs flex items-center gap-2">
                <Workflow className="w-4 h-4 text-[var(--primary)]" /> BPMN 2.0 Studio
              </Link>
              <button onClick={onScheduleMeeting} className="btn btn-dark py-2.5 px-5 text-xs flex items-center gap-2 cursor-pointer">
                <Calendar className="w-4 h-4" /> Schedule Call
              </button>
            </div>

            {/* Social Links */}
            <div className="socials flex items-center gap-3 pt-1">
              <a href={personalData.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <GithubIcon className="w-4 h-4" />
              </a>
              <a href={personalData.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a href={personalData.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <InstagramIcon className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* RIGHT COLUMN: Compact Sleek 3D Profile Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <SpotlightCard glowColor="rgba(99, 102, 241, 0.2)" className="w-full max-w-sm rounded-[28px]">
              <div
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
                onClick={onOpenProfile}
                style={tiltStyle}
                className="hero-card cursor-pointer group bg-[var(--dark)] border border-white/10 rounded-[28px] overflow-hidden shadow-2xl transition-all"
                title="Klik untuk melihat profil lengkap & foto HD Zacky!"
              >
                <div className="hero-card-photo relative overflow-hidden h-72 bg-slate-950">
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800"
                    alt="Zacky Farel Muhammad"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                    <span className="px-3.5 py-2 bg-white/20 backdrop-blur-md border border-white/30 rounded-full text-white text-xs font-bold flex items-center gap-2 shadow-2xl">
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                      <span>Buka Profil Full HD</span>
                    </span>
                  </div>
                  <div className="hero-card-name p-4">
                    <strong className="text-lg text-white">Zacky Farel <span className="hl text-indigo-400 italic font-serif-luxury">M.</span></strong>
                    <div className="role-sm text-xs text-slate-300 mt-0.5">Information Systems & Developer</div>
                  </div>
                </div>

                <div className="hero-card-foot p-3.5 bg-slate-900 border-t border-white/10 flex items-center justify-between">
                  <div className="hcf-left flex items-center gap-2.5">
                    <div className="avatar-dot w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">ZFM</div>
                    <div>
                      <div className="who text-xs font-bold text-white">@zacky.farel</div>
                      <div className="status text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse" />
                        Online
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); onOpenProfile(); }}
                    className="hcf-btn text-xs py-1.5 px-3.5 bg-white text-slate-950 rounded-full font-bold hover:bg-indigo-600 hover:text-white transition cursor-pointer"
                  >
                    View Profile
                  </button>
                </div>
              </div>
            </SpotlightCard>
          </div>

        </div>

        {/* QUICK STATS HORIZONTAL BAR BELOW HERO */}
        <div id="statsGrid" className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 pt-8 border-t border-[var(--line)]">
          
          <SpotlightCard glowColor="rgba(99, 102, 241, 0.1)" className="rounded-2xl">
            <div className="p-4 bg-[var(--card-solid)] border border-[var(--line)] rounded-2xl flex items-center gap-3.5 shadow-sm">
              <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-600 font-bold">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl font-extrabold text-[var(--ink)]">{statCounts.semester}th</div>
                <div className="text-[11px] text-[var(--ink-soft)] font-medium">Semester S1 Sisfo UPNVJ</div>
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard glowColor="rgba(99, 102, 241, 0.1)" className="rounded-2xl">
            <div className="p-4 bg-[var(--card-solid)] border border-[var(--line)] rounded-2xl flex items-center gap-3.5 shadow-sm">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 font-bold">
                <FolderGit2 className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl font-extrabold text-[var(--ink)]">{statCounts.projects}+</div>
                <div className="text-[11px] text-[var(--ink-soft)] font-medium">Proyek Enterprise & POS</div>
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard glowColor="rgba(99, 102, 241, 0.1)" className="rounded-2xl">
            <div className="p-4 bg-[var(--card-solid)] border border-[var(--line)] rounded-2xl flex items-center gap-3.5 shadow-sm">
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-600 font-bold">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl font-extrabold text-[var(--ink)]">{statCounts.skills}+</div>
                <div className="text-[11px] text-[var(--ink-soft)] font-medium">Teknologi Dikuasai</div>
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard glowColor="rgba(99, 102, 241, 0.1)" className="rounded-2xl">
            <div className="p-4 bg-[var(--card-solid)] border border-[var(--line)] rounded-2xl flex items-center gap-3.5 shadow-sm">
              <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-600 font-bold">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl font-extrabold text-[var(--ink)]">{statCounts.satisfaction}%</div>
                <div className="text-[11px] text-[var(--ink-soft)] font-medium">Kualitas Kode & Presisi</div>
              </div>
            </div>
          </SpotlightCard>

        </div>

      </div>
    </section>
  );
}

