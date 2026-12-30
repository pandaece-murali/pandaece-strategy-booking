"use client";

import { useEffect, useRef, useState } from "react";

export type IndustryItem = {
  name: string;
  icon: string;
  description: string;
};

type IndustriesDeckProps = {
  items: IndustryItem[];
};

const CARD_ANGLES = [-7, -4, -1.5, 1.5, 4, 7];
const CARD_OFFSETS = [14, 5, 0, 0, 5, 14];
const CARD_SPREAD_X = [-515, -309, -103, 103, 309, 515];

function highlightKeywords(text: string) {
  const keywords = [
    "high-intent lead generation",
    "Enrolment-driven campaigns",
    "automated admission funnels",
    "Patient acquisition",
    "appointment-booking automation",
    "Direct-booking growth",
    "reduces OTA dependency",
    "Footfall and booking campaigns",
    "D2C wellness brands",
    "Qualified buyer leads",
    "site-visit scheduling",
    "CRM-led follow-up",
  ];
  const pattern = new RegExp(`(${keywords.join("|")})`, "gi");
  return text.split(pattern).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="lusion-card-highlight">
        {part}
      </strong>
    ) : (
      part
    )
  );
}

export default function IndustriesDeck({ items }: IndustriesDeckProps) {
  const [scrollFocus, setScrollFocus] = useState<number>(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    let current = 0;
    let target = 0;

    function computeTarget() {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const start = viewportH * 0.25;
      const total = Math.max(1, rect.height - viewportH * 0.85);
      const raw = (start - rect.top) / total;
      target = Math.min(1, Math.max(0, raw));
    }

    function tick() {
      const deck = deckRef.current;
      const track = trackRef.current;
      current += (target - current) * 0.085;
      if (Math.abs(target - current) < 0.0005) {
        current = target;
      }

      if (deck && track) {
        deck.style.setProperty("--spread", "1");
        track.style.setProperty("--spread", current.toFixed(4));
        const idx = Math.min(
          items.length - 1,
          Math.floor(current * items.length)
        );
        setScrollFocus(idx);
      }

      rafId = requestAnimationFrame(tick);
    }

    computeTarget();
    rafId = requestAnimationFrame(tick);
    window.addEventListener("scroll", computeTarget, { passive: true });
    window.addEventListener("resize", computeTarget, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", computeTarget);
      window.removeEventListener("resize", computeTarget);
    };
  }, [items.length]);

  const focusedIndex = scrollFocus;

  return (
    <div ref={trackRef} className="lusion-scroll-track">
      <div className="lusion-sticky-stage">
        <div className="lusion-deck-wrap">
          <div className="lusion-deck-bg-word" aria-hidden="true">
            INDUSTRIES
          </div>
          <svg
            className="lusion-bg-arc"
            viewBox="0 0 1440 420"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="lusion-bg-arc-path"
              d="M -40 120 Q 360 440 760 220 T 1480 120"
              fill="none"
              stroke="rgba(255,255,255,0.88)"
              strokeWidth="22"
              strokeLinecap="round"
              pathLength="1"
            />
          </svg>
          <div
            ref={deckRef}
            className="lusion-deck has-spotlight"
            role="list"
            style={{ "--spread": 1 } as React.CSSProperties}
          >
            {items.map((industry, index) => {
              const isFocused = focusedIndex === index;
              const angle = CARD_ANGLES[index % CARD_ANGLES.length];
              const offset = CARD_OFFSETS[index % CARD_OFFSETS.length];
              const spreadX = CARD_SPREAD_X[index % CARD_SPREAD_X.length];

              return (
                <article
                  key={industry.name}
                  role="listitem"
                  tabIndex={0}
                  className={`lusion-card${
                    isFocused ? " is-spotlight" : " is-blurred"
                  }`}
                  style={
                    {
                      "--card-angle": `${angle}deg`,
                      "--card-offset": `${offset}px`,
                      "--card-spread-x": `${spreadX}px`,
                      "--card-index": index,
                      "--stack-tilt": `${(index - 2.5) * 1.4}deg`,
                    } as React.CSSProperties
                  }
                >
                  <div className="lusion-card-frame">
                    <div className="lusion-card-top">
                      <span className="lusion-card-num">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="lusion-card-icon" aria-hidden="true">
                        {industry.icon}
                      </span>
                    </div>
                    <div className="lusion-card-center">
                      <span className="lusion-card-emblem" aria-hidden="true">
                        {industry.icon}
                      </span>
                      <h3>{industry.name}</h3>
                    </div>
                    <p className="lusion-card-desc">
                      {highlightKeywords(industry.description)}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="lusion-scroll-hint" aria-hidden="true">
            {String(focusedIndex + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")} — Scroll to spotlight next
            industry ↓
          </p>
        </div>
      </div>
    </div>
  );
}
