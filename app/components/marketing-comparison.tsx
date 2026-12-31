"use client";

import { useEffect, useRef, useState } from "react";

type ComparisonMode = "traditional" | "pandaece";

const comparisonContent = {
  pandaece: {
    points: [
      ["✔", "22+ years of hands-on marketing leadership: strategy backed by real experience"],
      ["✔", "Full-funnel accountability: ads, CRM and automation under one roof"],
      ["✔", "ROI-first: we optimise for revenue and qualified leads, not vanity metrics"],
      ["✔", "Transparent reporting: real-time dashboards and clear monthly reviews"],
      ["✔", "Industry-specific playbooks: faster ramp-up and lower testing costs"],
      ["✔", "Direct founder involvement: strategic oversight on every account"],
    ],
    illustrationTitle: "PANDAeCe",
    illustrationDescription: "A smarter approach",
    illustrationIcon: "🚀",
  },
  traditional: {
    points: [
      ["✕", "Junior account managers with no senior strategic oversight"],
      ["✕", "Disconnected vendors: ads, CRM and automation don't talk"],
      ["✕", "Chasing vanity metrics like clicks and impressions over ROI"],
      ["✕", "Vague monthly PDFs with no real-time pipeline visibility"],
      ["✕", "Generic templates that waste budget on trial and error"],
      ["✕", "No founder involvement once the contract is signed"],
    ],
    illustrationTitle: "Traditional",
    illustrationDescription: "Without the right strategy",
    illustrationIcon: "😵‍💫",
  },
};

export default function MarketingComparison() {
  const [mode, setMode] = useState<ComparisonMode>("traditional");
  const [celebrating, setCelebrating] = useState(false);
  const hasTriggeredRef = useRef(false);
  const sectionRef = useRef<HTMLElement>(null);
  const content = comparisonContent[mode];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    let switchTimer: number | undefined;
    let celebrationTimer: number | undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasTriggeredRef.current) {
          hasTriggeredRef.current = true;
          observer.disconnect();
          switchTimer = window.setTimeout(() => {
            setMode("pandaece");
            setCelebrating(true);
            celebrationTimer = window.setTimeout(() => setCelebrating(false), 1500);
          }, 5000);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (switchTimer !== undefined) window.clearTimeout(switchTimer);
      if (celebrationTimer !== undefined) window.clearTimeout(celebrationTimer);
    };
  }, []);

  return (
    <section ref={sectionRef} className="comparison-section" aria-labelledby="comparison-heading">
      {celebrating && <div className="comparison-confetti" aria-hidden="true">{Array.from({ length: 16 }, (_, index) => <span key={index} />)}</div>}
      <div className="page-wrap">
        <header className="comparison-header">
          <span className="comparison-eyebrow">Why PANDAeCe</span>
          <h2 id="comparison-heading">Why Brands Choose <span className="highlight">PANDAeCe</span></h2>
          <p>We combine smart marketing strategies, creative solutions and technology to help businesses achieve better results.</p>
          <div className="comparison-toggle" role="group" aria-label="Compare marketing approaches">
            <button
              type="button"
              className={mode === "traditional" ? "is-active" : ""}
              aria-pressed={mode === "traditional"}
              onClick={() => setMode("traditional")}
            >
              Traditional
            </button>
            <button
              type="button"
              className={mode === "pandaece" ? "is-active" : ""}
              aria-pressed={mode === "pandaece"}
              onClick={() => setMode("pandaece")}
            >
              PANDAeCE
            </button>
          </div>
        </header>

        <div className={`comparison-content comparison-${mode}`} aria-live="polite">
          <div className="comparison-illustration">
            <span className="comparison-illustration-icon" aria-hidden="true">{content.illustrationIcon}</span>
            <div className="comparison-meter" aria-hidden="true"><span /></div>
            <h3>{content.illustrationTitle}</h3>
            <p>{content.illustrationDescription}</p>
          </div>
          <ul className="comparison-points">
            {content.points.map(([icon, title]) => (
              <li key={title}>
                <span className="comparison-point-icon" aria-hidden="true">{icon}</span>
                <p><strong>{title}</strong></p>
                <span className="comparison-point-confetti" aria-hidden="true">
                  {Array.from({ length: 12 }, (_, index) => <i key={index} />)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
