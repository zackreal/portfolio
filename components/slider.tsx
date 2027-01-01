"use client";

import { useId } from "react";

interface SliderProps {
  label: string;
  value: number;
  /** Nilai yang ditampilkan dan dibacakan, misalnya "4 hari". */
  text: string;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
}

export default function Slider({ label, value, text, onChange, ...range }: SliderProps) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-semibold">{label}</label>
        <output htmlFor={id} className="text-xl font-extrabold tabular-nums">{text}</output>
      </div>
      <input id={id} type="range" value={value} aria-valuetext={text} onChange={(event) => onChange(Number(event.target.value))} className="range" {...range} />
    </div>
  );
}
