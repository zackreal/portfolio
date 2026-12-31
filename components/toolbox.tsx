"use client";

import { useState } from "react";
import SectionTitle from "@/components/section-title";
import ProjectSymbol, { type SymbolName } from "@/components/symbols";
import { order, useReveal } from "@/hooks/use-reveal";
import { otherTools, projects, thisSiteStack } from "@/lib/content";
import { useLang } from "@/lib/preferences";
import { techLogos } from "@/lib/tech-logos";
import { ui } from "@/lib/ui-text";

function LogoTile({ tool, index, isMatch, onHover, onPick }: { tool: string; index: number; isMatch: boolean; onHover: (tool: string | null) => void; onPick: (tool: string) => void }) {
  const logo = techLogos[tool];
  return (
    <li className="reveal-flip" style={order(index)}>
      <button
        type="button"
        onPointerEnter={(event) => event.pointerType === "mouse" && onHover(tool)}
        onPointerLeave={() => onHover(null)}
        onClick={() => onPick(tool)}
        aria-pressed={isMatch}
        className="logo-tile"
      >
        {logo ? (
          <svg aria-hidden="true" viewBox="0 0 24 24" fill={logo.color} className="size-9"><path d={logo.path} /></svg>
        ) : (
          <ProjectSymbol name="flow" className="size-9 text-[#4338ca]" />
        )}
        <span>{tool}</span>
      </button>
    </li>
  );
}

interface Row {
  id: string;
  name: string;
  symbol: SymbolName | null;
  stack: string[];
}

function StackRow({ row, active, onHover, onPick }: { row: Row; active: string | null; onHover: (tool: string | null) => void; onPick: (tool: string) => void }) {
  const list = useReveal<HTMLDivElement>();
  return (
    <div ref={list} className="stack-row" data-dim={active !== null && !row.stack.includes(active)}>
      <h3 className="flex items-center gap-4 text-2xl font-extrabold leading-7 sm:text-3xl sm:leading-9">
        {row.symbol && <span className={`symbol-tile world world-${row.id}`}><ProjectSymbol name={row.symbol} /></span>}
        {row.name}
      </h3>
      <ul className="flex flex-wrap gap-2.5">
        {row.stack.map((tool, index) => <LogoTile key={tool} tool={tool} index={index} isMatch={tool === active} onHover={onHover} onPick={onPick} />)}
      </ul>
    </div>
  );
}

export default function Toolbox() {
  const { t } = useLang();
  const [hovered, setHovered] = useState<string | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const active = hovered ?? picked;
  const rows: Row[] = [
    ...projects.map((project) => ({ id: project.id, name: project.name, symbol: project.id, stack: project.stack })),
    { id: "site", name: t(ui.thisSite), symbol: null, stack: thisSiteStack },
    { id: "other", name: t(ui.otherTools), symbol: null, stack: otherTools },
  ];
  const places = rows.filter((row) => active !== null && row.id !== "other" && row.stack.includes(active)).map((row) => row.name);
  const status = active === null ? t(ui.toolsHint) : `${active}: ${places.length > 0 ? places.join(", ") : t(ui.toolsElsewhere)}`;

  return (
    <section id="tools" aria-labelledby="tools-title" className="wide pt-28">
      <div className="px-2 sm:px-6">
        <SectionTitle id="tools-title" text={t(ui.toolsTitle)} />
        <p className="mt-3">{t(ui.toolsLead)}</p>
      </div>
      <p role="status" className="tools-status">{status}</p>
      <div className="grid gap-3">
        {rows.map((row) => (
          <StackRow key={row.id} row={row} active={active} onHover={setHovered} onPick={(tool) => setPicked(tool === picked ? null : tool)} />
        ))}
      </div>
    </section>
  );
}
