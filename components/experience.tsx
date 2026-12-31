"use client";

import SectionTitle from "@/components/section-title";
import { order, useReveal } from "@/hooks/use-reveal";
import { experiences, testimonials } from "@/lib/content";
import { useLang } from "@/lib/preferences";
import { ui } from "@/lib/ui-text";

const badgeStyles = ["badge-indigo", "badge-yellow"];
const bubbleStyles = ["world-bumi", "world-cleankilo", "world-jurusanku"];

export default function Experience() {
  const { t } = useLang();
  const badges = useReveal<HTMLOListElement>();
  const quotes = useReveal<HTMLDivElement>();
  return (
    <section id="experience" aria-labelledby="experience-title" className="wrap pt-28">
      <SectionTitle id="experience-title" text={t(ui.experienceTitle)} />
      <ol ref={badges} className="mt-14 grid gap-x-10 gap-y-14 lg:grid-cols-2">
        {experiences.map((experience, index) => (
          <li key={experience.company} className={`id-badge reveal-hang ${badgeStyles[index]}`} style={order(index)}>
            <div className="id-badge-head">
              <h3 className="text-3xl font-extrabold leading-9">{experience.company}</h3>
              <p>{t(experience.period)}</p>
            </div>
            <div className="p-6">
              <p className="text-lg font-bold">{t(experience.role)}</p>
              <ul className="mt-2 list-disc pl-5">
                {experience.points.map((point) => <li key={point.id} className="py-0.5">{t(point)}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <h2 className="mt-24 max-w-[16em] text-3xl font-extrabold leading-10">{t(ui.quotesTitle)}</h2>
      <div ref={quotes} className="mt-8 grid items-start gap-6 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <figure key={testimonial.quote} className="bubble-item reveal-chat" style={order(index)}>
            <blockquote lang="id" className={`bubble world ${bubbleStyles[index]}`}>{testimonial.quote}</blockquote>
            <figcaption className="mt-5 pl-2 font-semibold">{t(testimonial.from)}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
