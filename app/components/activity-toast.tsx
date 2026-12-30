"use client";

import { useEffect, useState } from "react";

const sectionNudges: Record<string, { icon: string; heading: string; detail: string }> = {
  top: {
    icon: "🚀",
    heading: "Want to grow faster?",
    detail: "Turn your ad spend into predictable revenue with PANDAeCe.",
  },
  ceo: {
    icon: "👋",
    heading: "Talk directly to Murali",
    detail: "22+ years of hands-on performance marketing & growth leadership.",
  },
  courses: {
    icon: "📈",
    heading: "Ready to scale?",
    detail: "Google Ads, Meta Ads, SEO, CRM & automation under one roof.",
  },
  industries: {
    icon: "🎯",
    heading: "Built for your industry",
    detail: "Ask for a custom growth playbook tailored to your market.",
  },
  framework: {
    icon: "⚡",
    heading: "Want a free funnel audit?",
    detail: "We'll show you exactly where revenue is leaking—no obligation.",
  },
  contact: {
    icon: "💬",
    heading: "Let's build your growth plan",
    detail: "Book a free 30-minute strategy call or message us on WhatsApp.",
  },
};

export default function ActivityToast() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [activeKey, setActiveKey] = useState<string>("top");

  useEffect(() => {
    if (dismissed) return;
    let timer: number | undefined;

    function detectSection() {
      const ids = ["contact", "framework", "industries", "courses", "ceo", "top"];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.45 && rect.bottom > 120) {
          return id;
        }
      }
      return "top";
    }

    function scheduleShow() {
      setVisible(false);
      if (timer) window.clearTimeout(timer);
      const next = detectSection();
      setActiveKey(next);
      timer = window.setTimeout(() => {
        setVisible(true);
      }, 3000);
    }

    scheduleShow();
    window.addEventListener("scroll", scheduleShow, { passive: true });
    return () => {
      if (timer) window.clearTimeout(timer);
      window.removeEventListener("scroll", scheduleShow);
    };
  }, [dismissed]);

  if (dismissed || !visible) return null;

  const nudge = sectionNudges[activeKey] || sectionNudges.top;

  return (
    <aside className="activity-toast" aria-label="PANDAeCE growth prompt">
      <div className="activity-toast-card" key={activeKey}>
        <span className="activity-toast-icon" aria-hidden="true">
          {nudge.icon}
        </span>
        <div className="activity-toast-copy" aria-live="polite">
          <span>PANDAeCe Growth Note</span>
          <strong>{nudge.heading}</strong>
          <p>{nudge.detail}</p>
        </div>
        <button
          type="button"
          className="activity-toast-close"
          aria-label="Dismiss growth note"
          onClick={() => setDismissed(true)}
        >
          ×
        </button>
      </div>
      <span
        className="activity-toast-progress"
        key={`progress-${activeKey}`}
        aria-hidden="true"
      />
    </aside>
  );
}
