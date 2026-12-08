// Services + Pillars

import React from "react";
import { PILLARS } from "../data/services.js";

function Services() {
  const [active, setActive] = React.useState(0);

  return (
    <section id="services" style={{ borderTop: "1px solid var(--border)" }}>
      <div className="wrap">
        <div className="section-head">
          <div className="meta">
            <div className="eyebrow label-dot">What we do</div>
            <div className="mono" style={{ fontSize: 11.5, color: "var(--ink-3)" }}>
              03 / pillars
            </div>
          </div>
          <h2>
            Three ways we work, <br />
            <span className="serif-italic">one outcome:</span> less manual work for your team.
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: 16,
            paddingBottom: 96,
          }}
          className="pillar-grid"
        >
          {PILLARS.map((p, i) => (
            <article
              key={p.n}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              tabIndex={0}
              className={`pillar ${active === i ? "is-active" : ""}`}
              style={{
                border: "1px solid var(--border)",
                borderRadius: 22,
                padding: "32px 28px",
                background: active === i ? "var(--ink)" : "var(--bg)",
                color: active === i ? "var(--bg)" : "var(--ink)",
                transition: "all .4s cubic-bezier(.2,.7,.2,1)",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                minHeight: 460,
                position: "relative",
                overflow: "hidden",
              }}
            >
              {active === i && (
                <div
                  aria-hidden
                  style={{
                    position: "absolute",
                    top: -100, right: -100,
                    width: 320, height: 320,
                    borderRadius: 999,
                    background: "var(--accent)",
                    filter: "blur(80px)",
                    opacity: 0.5,
                    pointerEvents: "none",
                  }}
                />
              )}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: 28,
                  position: "relative",
                }}
              >
                <div className="mono" style={{ fontSize: 12, color: active === i ? "var(--accent-2)" : "var(--ink-3)" }}>
                  {p.n}
                </div>
                <div className="mono" style={{ fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: active === i ? "var(--bg)" : "var(--ink-3)" }}>
                  {p.kicker}
                </div>
              </div>

              <h3
                className="display"
                style={{
                  fontSize: 32,
                  lineHeight: 1.05,
                  margin: 0,
                  marginBottom: 18,
                  position: "relative",
                  letterSpacing: "-0.01em",
                }}
              >
                {p.title.split(" ").map((w, k) =>
                  w.match(/^(drains|hand|next|wanted|agent\.)$/i) ? (
                    <span key={k} className="serif-italic" style={{ color: active === i ? "var(--accent-2)" : "var(--accent)" }}>
                      {w}{" "}
                    </span>
                  ) : (
                    <React.Fragment key={k}>{w} </React.Fragment>
                  )
                )}
              </h3>

              <p style={{ fontSize: 14.5, color: active === i ? "color-mix(in oklab, var(--bg) 80%, var(--ink))" : "var(--ink-2)", margin: 0, marginBottom: 28, lineHeight: 1.55, position: "relative" }}>
                {p.body}
              </p>

              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  marginTop: "auto",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  position: "relative",
                }}
              >
                {p.items.map((it) => (
                  <li
                    key={it}
                    style={{
                      fontSize: 13.5,
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      paddingTop: 10,
                      borderTop: `1px solid ${active === i ? "color-mix(in oklab, var(--bg) 25%, transparent)" : "var(--border)"}`,
                    }}
                  >
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, color: active === i ? "var(--accent-2)" : "var(--ink-3)", width: 18 }}>
                      —
                    </span>
                    {it}
                  </li>
                ))}
              </ul>
              <a
                href={p.href}
                className="pillar-link"
                style={{
                  marginTop: 22,
                  position: "relative",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: 14,
                  fontWeight: 500,
                  color: active === i ? "var(--accent-2)" : "var(--accent-ink)",
                }}
              >
                {p.linkLabel} <span aria-hidden>→</span>
              </a>
            </article>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .pillar:hover { transform: translateY(-2px); }
        @media (min-width: 900px) {
          .pillar-grid { grid-template-columns: repeat(3, 1fr) !important; gap: 20px !important; }
        }
      ` }} />
    </section>
  );
}

export { Services };
