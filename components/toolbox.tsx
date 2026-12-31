"use client";

import ProjectSymbol, { type SymbolName } from "@/components/symbols";
import { otherTools, projects, thisSiteStack } from "@/lib/content";
import { useLang } from "@/lib/preferences";
import { techLogos } from "@/lib/tech-logos";
import { ui } from "@/lib/ui-text";

function LogoTile({ tool }: { tool: string }) {
  const logo = techLogos[tool];
  return (
    <li className="logo-tile">
      {logo ? (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill={logo.color} className="size-9"><path d={logo.path} /></svg>
      ) : (
        <ProjectSymbol name="flow" className="size-9 text-[#4338ca]" />
      )}
      <span>{tool}</span>
    </li>
  );
}

export default function Toolbox() {
  const { t } = useLang();
  const rows = [
    ...projects.map((project) => ({ id: project.id as string, name: project.name, symbol: project.id as SymbolName | null, stack: project.stack })),
    { id: "site", name: t(ui.thisSite), symbol: null, stack: thisSiteStack },
    { id: "other", name: t(ui.otherTools), symbol: null, stack: otherTools },
  ];

  return (
    <section id="tools" aria-labelledby="tools-title" className="wide pt-28">
      <div className="px-2 sm:px-6">
        <h2 id="tools-title" className="section-title">{t(ui.toolsTitle)}</h2>
        <p className="mt-3">{t(ui.toolsLead)}</p>
      </div>
      <div className="mt-10 grid gap-3">
        {rows.map((row) => (
          <div key={row.id} className="stack-row">
            <h3 className="flex items-center gap-4 text-2xl font-extrabold leading-7 sm:text-3xl sm:leading-9">
              {row.symbol && <span className={`symbol-tile world world-${row.id}`}><ProjectSymbol name={row.symbol} /></span>}
              {row.name}
            </h3>
            <ul className="flex flex-wrap gap-2.5">
              {row.stack.map((tool) => <LogoTile key={tool} tool={tool} />)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
