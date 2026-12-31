import type { ReactNode } from "react";

type Tone = "plain" | "tint" | "deep";

interface BandProps {
  tone: Tone;
  /** Warna bagian sebelumnya, untuk mengisi ruang di atas tepi kertas. */
  after: Tone;
  isFlipped?: boolean;
  children: ReactNode;
}

const EDGE = "C240 44 480 44 720 74S1200 112 1440 78V140H0Z";

/**
 * Satu bagian halaman selebar layar, dibuka dengan tepi tiga lembar kertas yang bertumpuk sejajar.
 * Tepinya punya ruang sendiri, jadi tidak pernah menimpa isi bagian mana pun.
 */
export default function Band({ tone, after, isFlipped = false, children }: BandProps) {
  return (
    <>
      <div aria-hidden="true" className={`edge edge-after-${after} tone-${tone}`} data-flipped={isFlipped}>
        <svg viewBox="0 0 1440 130" preserveAspectRatio="none">
          <path d={`M0 84${EDGE}`} transform="translate(0 -40)" className="edge-accent" />
          <path d={`M0 84${EDGE}`} transform="translate(0 -20)" className="edge-middle" />
          <path d={`M0 84${EDGE}`} className="edge-front" />
        </svg>
      </div>
      <div className={`band tone-${tone}`}>{children}</div>
    </>
  );
}
