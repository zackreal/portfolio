"use client";

import { useState, useEffect } from "react";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/constants/portfolio-data";

/**
 * Testimonials carousel with dot pagination.
 * Each testimonial displays quote, author name, and role.
 */
export default function TestimonialsSection() {
  const [testiIdx, setTestiIdx] = useState(0);

  // Scroll reveal
  useEffect(() => {
    const els = document.querySelectorAll("#testimonials .reveal");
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
    <section id="testimonials" className="section">
      <div className="wrap testi-head reveal">
        <h2 className="h2">
          What People <span className="accent">Say</span>.
        </h2>
      </div>

      <div className="wrap testi-wrap reveal">
        <div className="testi-card">
          <Quote className="w-8 h-8 text-[var(--primary)]/20 mx-auto mb-3" />
          <p className="testi-quote">
            &quot;{TESTIMONIALS[testiIdx].quote}&quot;
          </p>

          <div className="testi-person">
            <div className="testi-avatar">
              {TESTIMONIALS[testiIdx].name[0]}
            </div>
            <div>
              <div className="testi-name">
                {TESTIMONIALS[testiIdx].name}
              </div>
              <div className="testi-role">
                {TESTIMONIALS[testiIdx].role}
              </div>
            </div>
          </div>

          {/* Dots Pagination */}
          <div className="testi-dots flex justify-center gap-2 mt-6">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setTestiIdx(i)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  testiIdx === i
                    ? "w-6 bg-[var(--primary)]"
                    : "w-2 bg-[var(--line)]"
                }`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
