// Work — interactive case study viewer

import React from "react";
import { CASES } from "../data/cases.js";

function Work() {
  const [open, setOpen] = React.useState("vanwala");

  return (
    <section id="work" style={{ borderTop: "1px solid var(--border)" }}>
      <div className="wrap">
        <div className="section-head">
          <div className="meta">
            <div className="eyebrow label-dot">Selected work</div>
            <div className="mono" style={{ fontSize: 11.5, color: "var(--ink-3)" }}>
              05 / case studies
            </div>
          </div>
          <h2>
            We build for <span className="serif-italic">features</span>, not for the showreel.
          </h2>
        </div>

        <p
          style={{
            maxWidth: "60ch",
            color: "var(--ink-2)",
            fontSize: 16,
            marginBottom: 48,
          }}
        >
          Most of our work lives behind login screens. What follows is what we actually
          built and why it mattered — click a row to expand, or{" "}
          <a href="/work/" className="text-link">browse all case studies</a>.
        </p>

        <div
          style={{
            border: "1px solid var(--border)",
            borderRadius: 22,
            overflow: "hidden",
            background: "var(--bg)",
            marginBottom: 96,
          }}
        >
          {CASES.map((c, i) => (
            <CaseRow
              key={c.slug}
              c={c}
              open={open === c.slug}
              onToggle={() => setOpen(open === c.slug ? null : c.slug)}
              isLast={i === CASES.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseRow({ c, open, onToggle, isLast }) {
  return (
    <div style={{ borderBottom: isLast ? "none" : "1px solid var(--border)" }}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`case-${c.slug}`}
        style={{
          all: "unset",
          boxSizing: "border-box",
          width: "100%",
          padding: "26px 28px",
          display: "grid",
          gridTemplateColumns: "64px 1fr 200px 140px 40px",
          gap: 20,
          alignItems: "center",
          cursor: "pointer",
          background: open ? "var(--bg-2)" : "transparent",
          transition: "background .25s ease",
        }}
        className="case-row"
      >
        <span className="mono" style={{ fontSize: 12, color: "var(--ink-3)" }}>
          /{String(CASES.indexOf(c) + 1).padStart(2, "0")}
        </span>
        <span className="display" style={{ fontSize: 28, lineHeight: 1.05 }}>
          {c.client}
        </span>
        <span className="mono" style={{ fontSize: 11.5, color: "var(--ink-3)", letterSpacing: ".08em", textTransform: "uppercase" }}>
          {c.sector}
        </span>
        <span className="mono" style={{ fontSize: 11.5, color: "var(--ink-3)" }}>
          {c.year}
        </span>
        <span
          style={{
            width: 32, height: 32,
            borderRadius: 99,
            border: "1px solid var(--border-2)",
            display: "grid", placeItems: "center",
            transition: "transform .3s ease, background .25s ease, color .25s ease",
            transform: open ? "rotate(45deg)" : "rotate(0)",
            background: open ? "var(--ink)" : "transparent",
            color: open ? "var(--bg)" : "var(--ink)",
            justifySelf: "end",
          }}
        >
          +
        </span>
      </button>

      <div
        id={`case-${c.slug}`}
        style={{
          maxHeight: open ? 900 : 0,
          overflow: "hidden",
          transition: "max-height .55s cubic-bezier(.2,.7,.2,1)",
        }}
      >
        <div
          style={{
            padding: "8px 28px 36px",
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr)",
            gap: 32,
          }}
          className="case-detail"
        >
          <div>
            <h3 className="display" style={{ fontSize: 36, lineHeight: 1.05, margin: 0, marginBottom: 18, maxWidth: "20ch" }}>
              {c.title}
            </h3>
            <p style={{ color: "var(--ink-2)", fontSize: 15.5, lineHeight: 1.55, margin: 0, marginBottom: 22, maxWidth: "55ch" }}>
              {c.summary}
            </p>

            <div className="mono" style={{ fontSize: 11, color: "var(--ink-3)", textTransform: "uppercase", letterSpacing: ".1em", marginBottom: 10 }}>
              ↳ outcome
            </div>
            <p style={{ fontFamily: "var(--font-display)", fontSize: 22, fontStyle: "italic", color: "var(--accent-ink)", margin: 0, marginBottom: 24, maxWidth: "40ch" }}>
              {c.outcome}
            </p>
            <a href={`/work/${c.slug}/`} className="btn btn-ghost" tabIndex={open ? 0 : -1}>
              Read the {c.client} case study <span className="arr">→</span>
            </a>
          </div>

          <div>
            <div className="mono" style={{ fontSize: 11, color: "var(--ink-3)", textTransform: "uppercase", letterSpacing: ".1em", marginBottom: 14 }}>
              What we built
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, marginBottom: 28 }}>
              {c.features.map((f, i) => (
                <li
                  key={i}
                  style={{
                    fontSize: 14.5,
                    padding: "10px 0",
                    borderTop: "1px solid var(--border)",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 14,
                  }}
                >
                  <span className="mono" style={{ fontSize: 11, color: "var(--ink-3)", paddingTop: 2, minWidth: 24 }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <div className="mono" style={{ fontSize: 11, color: "var(--ink-3)", textTransform: "uppercase", letterSpacing: ".1em", marginBottom: 10 }}>
              Stack
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {c.stack.map((s) => (
                <span
                  key={s}
                  className="mono"
                  style={{
                    fontSize: 11.5,
                    padding: "5px 10px",
                    borderRadius: 99,
                    border: "1px solid var(--border-2)",
                    color: "var(--ink-2)",
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .case-row:hover { background: var(--bg-2); }
        .case-detail .btn { white-space: normal; }
        @media (max-width: 780px) {
          .case-row { grid-template-columns: 40px 1fr 40px !important; }
          .case-row > :nth-child(3), .case-row > :nth-child(4) { display: none; }
        }
        @media (min-width: 900px) {
          .case-detail { grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr) !important; gap: 60px !important; padding: 8px 80px 44px 92px !important; }
        }
      ` }} />
    </div>
  );
}

export { Work };
