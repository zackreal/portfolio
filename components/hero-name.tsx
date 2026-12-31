"use client";

import { type RefObject } from "react";
import { useDodge } from "@/hooks/use-dodge";
import { order } from "@/hooks/use-reveal";

const LAST_NAME = "Muhammad";

/** Nama di halaman depan. "Muhammad" ditulis seperti tanda tangan begitu `isWriting` bernilai true. */
export default function HeroName({ ref, isWriting }: { ref: RefObject<HTMLHeadingElement | null>; isWriting: boolean }) {
  const dodge = useDodge(ref);
  return (
    <h1 ref={ref} {...dodge} data-writing={isWriting} className="hero-name">
      <span className="sr-only">Zacky Farel Muhammad</span>
      <span aria-hidden="true" className="block whitespace-nowrap">
        {[..."Zacky Farel"].map((letter, index) => (letter === " " ? " " : <span key={index} className="letter" style={order(index)}>{letter}</span>))}
      </span>
      <span aria-hidden="true" className="signature">
        {[...LAST_NAME].map((letter, index) => <span key={index} className="ink" style={order(index)}>{letter}</span>)}
        <svg viewBox="0 0 600 60" fill="none" className="flourish">
          <path d="M8 38C150 14 380 6 590 16 430 18 250 30 172 52" pathLength="1" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </h1>
  );
}
