"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Workflow, ArrowRight } from "lucide-react";

/**
 * High-impact CTA banner linking to the dedicated BPMN Architecture page.
 */
export default function ArchitectureBanner() {
  // Scroll reveal
  useEffect(() => {
    const el = document.querySelector(".arch-banner-wrap .reveal");
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("in-view");
        }),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section arch-banner-wrap">
      <div className="wrap reveal">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white relative overflow-hidden shadow-2xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full text-xs font-bold uppercase tracking-wider">
              <Workflow className="w-3.5 h-3.5" /> Dedicated System Architecture
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
              Jelajahi{" "}
              <span className="font-serif-luxury font-normal text-indigo-300">
                Enterprise BPMN 2.0 Simulator
              </span>{" "}
              Terpisah.
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Lihat secara mendalam arsitektur mikroservis kompleks buatan Zacky,
              simulasi ekstraksi PDF LPDB-KUMKM, formulasi komisi GlowPOS,
              hingga enkripsi audit SHA-256 dalam studio simulasi terpisah yang
              canggih!
            </p>
          </div>

          <div className="relative z-10 flex-none">
            <Link
              href="/architecture"
              className="btn btn-primary text-xs sm:text-sm py-3.5 px-6 shadow-xl shadow-indigo-500/30 flex items-center gap-2 group cursor-pointer"
            >
              <span>Buka Studio BPMN 2.0</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
