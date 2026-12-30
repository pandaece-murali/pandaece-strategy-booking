"use client";

import Image from "next/image";
import { useState } from "react";

const CEO_IMAGE_URL = "/murali-founder.jpg";

export default function CeoCard() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className={`ceo-flip-card${isFlipped ? " is-flipped" : ""}`}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          setIsFlipped(true);
        }
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") {
          setIsFlipped(false);
        }
      }}
      onClick={() => setIsFlipped((current) => !current)}
    >
      <div className="ceo-flip-inner">
        <div className="ceo-card-face ceo-card-front">
          <div className="ceo-card-photo">
            <Image
              src={CEO_IMAGE_URL}
              alt="Murali N. Naidu, Founder and Chief Executive Officer at PANDAeCE"
              fill
              sizes="(max-width: 900px) 100vw, 440px"
              loading="lazy"
              unoptimized
            />
            <div className="ceo-portrait-shade" aria-hidden="true" />
            <div className="ceo-front-copy">
              <span>Founder &amp; CEO</span>
              <h3>Murali N Naidu</h3>
              <p>Founder &amp; CEO, PANDAeCe Pvt Ltd</p>
            </div>
          </div>
          <button
            type="button"
            className="ceo-flip-button"
            tabIndex={isFlipped ? -1 : 0}
            aria-expanded={isFlipped}
            onClick={(event) => {
              event.stopPropagation();
              setIsFlipped(true);
            }}
          >
            Read CEO Message <span aria-hidden="true">↻</span>
          </button>
        </div>

        <div className="ceo-card-face ceo-card-back">
          <span className="ceo-back-label">Meet the Founder</span>
          <h3 id="ceo-heading">Murali N Naidu</h3>
          <strong>Founder &amp; CEO, PANDAeCe Pvt Ltd</strong>
          <p className="ceo-back-bio">
            Performance Marketer | Growth &amp; Startup Consultant
          </p>
          <blockquote>
            At PANDAeCe, we don&apos;t sell clicks. We build revenue systems.
          </blockquote>
          <button
            type="button"
            className="ceo-flip-button"
            tabIndex={isFlipped ? 0 : -1}
            aria-expanded={isFlipped}
            onClick={(event) => {
              event.stopPropagation();
              setIsFlipped(false);
            }}
          >
            Back to photo <span aria-hidden="true">↻</span>
          </button>
        </div>
      </div>
    </div>
  );
}
