"use client";

import { useRef } from "react";

type CursorGlowWordProps = {
  word?: string;
  caption?: string;
};

export default function CursorGlowWord({
  word = "PANDAeCe",
  caption = "PERFORMANCE · CRM · AUTOMATION",
}: CursorGlowWordProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
    el.style.setProperty("--glow-opacity", "1");
  }

  function handlePointerLeave() {
    const el = containerRef.current;
    if (!el) return;
    el.style.setProperty("--glow-opacity", "0");
  }

  return (
    <section className="glow-word-section" aria-label={word}>
      <div
        ref={containerRef}
        className="glow-word-stage"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div className="glow-word-ambient" aria-hidden="true" />
        <span className="glow-word-base" aria-hidden="true">
          {word}
        </span>
        <span className="glow-word-lit" aria-hidden="true">
          {word}
        </span>
        <p className="glow-word-caption">{caption}</p>
      </div>
    </section>
  );
}
