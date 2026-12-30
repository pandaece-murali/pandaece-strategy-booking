"use client";

import { useEffect, useState } from "react";

const WORDS = ["together!", "faster!", "smarter!", "bigger!"];

export default function AnimatedCtaText() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % WORDS.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  const line1 = "Let's work";
  const line2 = WORDS[wordIndex];

  return (
    <h2 className="lusion-anim-heading" aria-label={`Let's work ${line2}`}>
      <span className="lusion-anim-line" aria-hidden="true">
        {line1.split("").map((char, i) => (
          <span
            key={i}
            className="lusion-anim-char"
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </span>
      <span
        className="lusion-anim-line lusion-anim-word-swap"
        key={line2}
        aria-hidden="true"
      >
        {line2.split("").map((char, i) => (
          <span
            key={i}
            className="lusion-anim-char lusion-anim-char-in"
            style={{ animationDelay: `${i * 0.055}s` }}
          >
            {char}
          </span>
        ))}
      </span>
    </h2>
  );
}
