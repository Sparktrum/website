// Testimonials — redesigned tastefully

import React from "react";

const VOICES = [
  {
    quote:
      "They didn't ask us to change how the warehouse works to fit their software. They watched how it works, then built around it.",
    name: "Operations Lead",
    role: "Logistics client",
    location: "Karachi",
  },
  {
    quote:
      "The thing that surprised me was how much of our customer service is now actually answered the first time. Our team finally has space to think.",
    name: "Head of CX",
    role: "Retail brand",
    location: "Atlanta",
  },
  {
    quote:
      "We treated them like consultants at first. Three months in I realized we were treating them like our engineering team — because they are.",
    name: "Founder",
    role: "Marketplace startup",
    location: "Dubai",
  },
];

function Voices() {
  return (
    <section style={{ borderTop: "1px solid var(--border)" }}>
      <div className="wrap">
        <div className="section-head">
          <div className="meta">
            <div className="eyebrow label-dot">In their words</div>
            <div className="mono" style={{ fontSize: 11.5, color: "var(--ink-3)" }}>
              attributions on request
            </div>
          </div>
          <h2>
            What they say <span className="serif-italic">after we ship.</span>
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: 20,
            paddingBottom: 96,
          }}
          className="voices-grid"
        >
          {VOICES.map((v, i) => (
            <figure
              key={i}
              style={{
                margin: 0,
                padding: "32px 28px 28px",
                border: "1px solid var(--border)",
                borderRadius: 22,
                background: i === 1 ? "var(--accent-soft)" : "var(--bg)",
                display: "flex",
                flexDirection: "column",
                minHeight: 280,
              }}
            >
              <div
                aria-hidden
                className="display"
                style={{
                  fontSize: 72,
                  lineHeight: 0.4,
                  color: i === 1 ? "var(--accent)" : "var(--ink-3)",
                  margin: 0,
                  marginBottom: 18,
                  fontStyle: "italic",
                }}
              >
                "
              </div>
              <blockquote
                className="display"
                style={{
                  margin: 0,
                  fontSize: 22,
                  lineHeight: 1.25,
                  color: "var(--ink)",
                  marginBottom: 24,
                  letterSpacing: "-0.005em",
                }}
              >
                {v.quote}
              </blockquote>
              <figcaption style={{ marginTop: "auto", borderTop: "1px solid var(--border)", paddingTop: 16 }}>
                <div style={{ fontSize: 13.5, fontWeight: 500 }}>{v.role}</div>
                <div className="mono" style={{ fontSize: 11, color: "var(--ink-3)", textTransform: "uppercase", letterSpacing: ".1em", marginTop: 2 }}>
                  {v.location}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        @media (min-width: 900px) {
          .voices-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
      ` }} />
    </section>
  );
}

export { Voices };
