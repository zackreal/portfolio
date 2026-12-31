"use client";

import Link from "next/link";
import Screenshots from "@/components/screenshots";
import ProjectSymbol from "@/components/symbols";
import { projects, type Project } from "@/lib/content";
import { useLang } from "@/lib/preferences";
import { ui } from "@/lib/ui-text";

function ProjectPanel({ project, isFlipped }: { project: Project; isFlipped: boolean }) {
  const { t } = useLang();
  return (
    <article id={project.id} className={`panel world world-${project.id}`} data-flipped={isFlipped}>
      <header className="project-head">
        <h3 className="project-title">
          <span className="symbol-tile symbol-tile-large"><ProjectSymbol name={project.id} className="size-9" /></span>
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
          {project.tryPath && <Link href={project.tryPath} className="button button-primary">{t(ui.tryPricing)}</Link>}
          <a href={project.code} className={project.demo || project.tryPath ? "plain-link font-semibold" : "button button-primary"}>{t(ui.viewCode)}<span className="sr-only"> {project.name}</span></a>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const { t } = useLang();
  return (
    <section id="projects" aria-labelledby="projects-title" className="wide pt-16">
      <div className="px-2 sm:px-6">
        <h2 id="projects-title" className="section-title">{t(ui.projectsTitle)}</h2>
        <p className="mt-3 max-w-[42em]">{t(ui.projectsLead)}</p>
      </div>
      <div className="mt-10 grid gap-6">
        {projects.map((project, index) => <ProjectPanel key={project.id} project={project} isFlipped={index % 2 === 1} />)}
      </div>
    </section>
  );
}
