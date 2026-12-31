"use client";

import { useDodge } from "@/hooks/use-dodge";
import { order, useReveal } from "@/hooks/use-reveal";

interface SectionTitleProps {
  as?: "h1" | "h2";
  id?: string;
  text: string;
}

/** Judul yang hurufnya naik satu per satu saat terlihat, dan menghindar saat kursor mendekat. */
export default function SectionTitle({ as: Tag = "h2", id, text }: SectionTitleProps) {
  const title = useReveal<HTMLHeadingElement>();
  const dodge = useDodge(title);
  const words = text.split(" ");
  return (
    <Tag ref={title} id={id} {...dodge} className="section-title">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wordIndex) => {
          const start = words.slice(0, wordIndex).join("").length;
          return (
            <span key={`${word}-${wordIndex}`}>
              <span className="inline-block whitespace-nowrap">
                {[...word].map((letter, index) => <span key={index} className="letter" style={order(start + index)}>{letter}</span>)}
              </span>{" "}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
