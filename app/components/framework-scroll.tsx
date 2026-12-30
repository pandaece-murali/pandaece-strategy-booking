"use client";

import { useEffect, useRef, useState } from "react";

type FrameworkStep = {
  number: string;
  title: string;
  description: string;
};

type FrameworkScrollProps = {
  steps: FrameworkStep[];
};

export default function FrameworkScroll({ steps }: FrameworkScrollProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    let rafId = 0;
    let current = 0;
    let target = 0;

    function computeTarget() {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const viewportH = window.innerHeight;
      // Start at 0 when track top hits near the top of the viewport, finish at 1 when track ends
      const start = viewportH * 0.18;
      const total = Math.max(1, rect.height - viewportH * 0.85);
      const raw = (start - rect.top) / total;
      target = Math.min(1, Math.max(0, raw));
    }

    function tick() {
      const track = trackRef.current;
      current += (target - current) * 0.1;
      if (Math.abs(target - current) < 0.0005) current = target;

      if (track) {
        track.style.setProperty("--fw-progress", current.toFixed(4));
        const idx = Math.min(
          steps.length - 1,
          Math.floor(current * steps.length)
        );
        setActiveStep(idx);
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
  }, [steps.length]);

  return (
    <div ref={trackRef} className="fw-scroll-track">
      <div className="fw-sticky-stage">
        <div className="page-wrap">
          <div className="section-heading centered">
            <span className="eyebrow">Our Approach</span>
            <h2 id="framework-heading">
              The PANDAeCe <span className="highlight">Growth Framework</span>
            </h2>
          </div>

          <div className="fw-line-wrap">
            <svg
              className="fw-wave-svg"
              viewBox="0 0 1000 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                className="fw-wave-bg"
                d="M 0 50 C 140 5, 220 5, 333 50 S 520 95, 666 50 S 860 5, 1000 50"
                fill="none"
                stroke="#E4E7EC"
                strokeWidth="4"
                strokeDasharray="10 8"
                strokeLinecap="round"
              />
              <path
                className="fw-wave-fill"
                d="M 0 50 C 140 5, 220 5, 333 50 S 520 95, 666 50 S 860 5, 1000 50"
                fill="none"
                stroke="#1E5EFF"
                strokeWidth="5"
                strokeLinecap="round"
                pathLength="1"
              />
            </svg>

            <div className="steps-grid">
              {steps.map((step, index) => (
                <article
                  className={`step-card fw-step${index <= activeStep ? " is-reached" : ""}`}
                  key={step.number}
                >
                  <span className="step-number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
