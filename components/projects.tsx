"use client";

import SectionTitle from "@/components/section-title";
import Link from "next/link";
import { Fragment, type FocusEvent } from "react";
import Screenshots from "@/components/screenshots";
import ProjectSymbol from "@/components/symbols";
import { useCardStack } from "@/hooks/use-card-stack";
import { projects, type Project } from "@/lib/content";
import { useLang } from "@/lib/preferences";
import { ui } from "@/lib/ui-text";

function ProjectPanel({ project, isFlipped }: { project: Project; isFlipped: boolean }) {
  const { t } = useLang();

  /** Kartu yang sedang tertutup dibuka lagi saat isinya dituju dengan keyboard. */
  function reveal(event: FocusEvent<HTMLElement>) {
    const isCovered = Number(event.currentTarget.style.getPropertyValue("--covered")) > 0.2;
    if (isCovered && event.target.matches(":focus-visible")) document.getElementById(project.id)?.scrollIntoView();
  }

  return (
    <article aria-labelledby={`${project.id}-title`} onFocus={reveal} className={`stack-card world ${isFlipped ? "world-light" : "world-sky"}`} data-flipped={isFlipped}>
      <header className="project-head">
        <h3 id={`${project.id}-title`} className="project-title">
          <span className="symbol-tile symbol-tile-large"><ProjectSymbol name={project.symbol} className="size-9" /></span>
          {project.name}
        </h3>
        <p className="mt-5 text-2xl font-bold leading-8 text-balance">{t(project.tagline)}</p>
        <p className="mt-2 text-base leading-6">{t(project.context)}</p>
      </header>
      <Screenshots project={project} />
      <div className="project-body">
        <p>{t(project.story)}</p>
        <p className="mt-3">{t(project.detail)}</p>
        <p className="mt-5"><strong>{t(ui.madeWith)}</strong> {project.stack.join(", ")}.</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
          {project.demo && <a href={project.demo} className="button button-primary">{t(ui.openDemo)}<span className="sr-only"> {project.name}</span></a>}
          {project.page && <Link href={project.page.path} className={`button ${project.demo ? "button-outline" : "button-primary"}`}>{t(ui[project.page.label])}</Link>}
          <a href={project.code} className={project.demo || project.page ? "plain-link font-semibold" : "button button-primary"}>{t(ui.viewCode)}<span className="sr-only"> {project.name}</span></a>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const { t } = useLang();
  const stack = useCardStack<HTMLDivElement>();
  return (
    <section id="projects" aria-labelledby="projects-title" className="wide">
      <div className="wide-head">
        <SectionTitle id="projects-title" text={t(ui.projectsTitle)} />
        <p className="mt-3 max-w-[42em]">{t(ui.projectsLead)}</p>
      </div>
      <div ref={stack} className="stack">
        {projects.map((project, index) => (
          <Fragment key={project.id}>
            <span id={project.id} />
            <ProjectPanel project={project} isFlipped={index % 2 === 1} />
          </Fragment>
        ))}
      </div>
    </section>
  );
}
