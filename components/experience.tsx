"use client";

import Proof from "@/components/proof";
import SectionTitle from "@/components/section-title";
import ProjectSymbol from "@/components/symbols";
import { order, useReveal } from "@/hooks/use-reveal";
import { experiences, projects } from "@/lib/content";
import { useLang } from "@/lib/preferences";
import { ui } from "@/lib/ui-text";

const badgeStyles = ["badge-solid", "badge-soft"];

export default function Experience() {
  const { t } = useLang();
  const badges = useReveal<HTMLOListElement>();
  return (
    <section id="experience" aria-labelledby="experience-title" className="wrap">
      <SectionTitle id="experience-title" text={t(ui.experienceTitle)} />
      <ol ref={badges} className="experience-list">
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
              {experience.hasProjects && (
                <>
                  <p className="mt-6 font-bold">{t(ui.zavilumProjects)}</p>
                  <ul className="built-here">
                    {projects.map((project) => (
                      <li key={project.id}>
                        <a href={`#${project.id}`}>
                          <span className="symbol-tile"><ProjectSymbol name={project.symbol} className="size-6" /></span>
                          <span className="min-w-0 font-bold leading-6">{project.name}<span className="block text-base font-normal leading-5 text-[var(--ink-soft)]">{t(project.kind)}</span></span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </li>
        ))}
      </ol>

      <Proof />
    </section>
  );
}
