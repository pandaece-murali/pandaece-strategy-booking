"use client";

import { useEffect, useState } from "react";

export type ClientSpotlightItem = {
  src: string;
  alt: string;
  tag: string;
  note: string;
};

type ClientSpotlightCarouselProps = {
  items: ClientSpotlightItem[];
};

export default function ClientSpotlightCarousel({
  items,
}: ClientSpotlightCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 2500);
    return () => window.clearInterval(timer);
  }, [items.length, paused]);

  const active = items[activeIndex];
  const total = items.length;

  function getRelativeOffset(index: number) {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  }

  return (
    <div className="client-spotlight">
      <p className="client-spotlight-name">{active.alt}</p>

      <div className="client-spotlight-stage" role="tablist" aria-label="Client logos">
        <div className="client-spotlight-glow" aria-hidden="true" />
        {items.map((item, index) => {
          const offset = getRelativeOffset(index);
          const abs = Math.abs(offset);
          const isCenter = offset === 0;
          const scale = isCenter ? 1.15 : abs === 1 ? 0.78 : abs === 2 ? 0.58 : 0.44;
          const opacity = isCenter ? 1 : abs === 1 ? 0.72 : abs === 2 ? 0.4 : 0.16;

          return (
            <button
              key={item.alt}
              type="button"
              role="tab"
              aria-selected={isCenter}
              aria-label={`View ${item.alt}`}
              className={`client-orb${isCenter ? " is-center" : ""}${
                item.alt === "The SafeTrader" ? " is-dark-orb" : ""
              }`}
              style={
                {
                  "--offset": offset,
                  transform: `translate(-50%, -50%) translateX(calc(${offset} * var(--orb-step, 130px))) scale(${scale})`,
                  opacity,
                  zIndex: 10 - abs,
                } as React.CSSProperties
              }
              onClick={() => setActiveIndex(index)}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="client-orb-img"
              />
            </button>
          );
        })}
      </div>

      <article
        className="client-spotlight-card"
        key={active.alt}
        aria-live="polite"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="client-spotlight-card-head">
          <strong>{active.alt}</strong>
          <span className="client-spotlight-tag">{active.tag}</span>
        </div>
        <p>&ldquo;{active.note}&rdquo;</p>
      </article>
    </div>
  );
}
