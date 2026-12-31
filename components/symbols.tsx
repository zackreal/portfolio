import type { ReactNode } from "react";

const shapes = {
  bumi: <><path d="M3 15h18l-2.500 5h-13z" /><path d="M6 15v-4h4v4M10 15V7h4v8M14 15v-6h4v6" /></>,
  cleankilo: <><rect x="4" y="2.500" width="16" height="19" rx="2.500" /><circle cx="12" cy="13.500" r="4.500" /><path d="M7.500 6h2M8 14c1.500-1.200 2.500 1 4 0s2.500-1 4 0" /></>,
  yieldpulse: <><path d="M12.500 3H20a1 1 0 0 1 1 1v7.500L11.500 21 3 12.500z" /><circle cx="16.500" cy="7.500" r="1.500" /><path d="m8.500 12.500 3 3" /></>,
  jurusanku: <><path d="M12 4 2 9l10 5 10-5z" /><path d="M6 11.500V17c3 2.500 9 2.500 12 0v-5.500M22 9v6" /></>,
  sales: <path d="M4 20V11M10 20V4M16 20v-6M21.500 20H2.500" />,
  medal: <><circle cx="12" cy="9" r="5.500" /><path d="M8.500 13.500 7 21.500l5-2.500 5 2.500-1.500-8" /></>,
  flow: <><circle cx="4" cy="12" r="2" /><rect x="9" y="8.500" width="7" height="7" rx="1.500" /><path d="M6 12h3M16 12h3" /><circle cx="21" cy="12" r="1.500" /></>,
} satisfies Record<string, ReactNode>;

export type SymbolName = keyof typeof shapes;

export default function ProjectSymbol({ name, className = "size-7" }: { name: SymbolName; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {shapes[name]}
    </svg>
  );
}
