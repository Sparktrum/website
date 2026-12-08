// How we work — process section

import React from "react";

const STEPS = [
  {
    n: "01",
    name: "Listen",
    body: "We sit with your team for a week. Watch the work happen. Map every step, every system, every place a person spends time they shouldn't.",
    out: "Workflow audit · cost model",
  },
  {
    n: "02",
    name: "Map",
    body: "We propose the smallest agent that could meaningfully reduce the load — what it touches, where humans stay in the loop, what done looks like.",
    out: "Architecture · scope · risks",
  },
  {
    n: "03",
    name: "Build",
    body: "Two-week sprints. Weekly demos. Real conversations with real data, not synthetic. Your team is in the loop the entire time.",
    out: "Working agent · in your environment",
  },
  {
    n: "04",
    name: "Ship & tune",
    body: "We go live in shadow mode first. Compare agent vs. human side-by-side. Tune until it's safe to flip over. Then we keep tuning.",
    out: "Production · observability · handoff",
  },
];

function Process() {
  return (
    <section id="process" style={{ background: "var(--ink)", color: "var(--bg)", padding: "0 0 96px" }}>
      <div className="wrap">
        <div className="section-head" style={{ paddingTop: 96 }}>
          <div className="meta">
            <div className="eyebrow label-dot" style={{ color: "color-mix(in oklab, var(--bg) 60%, var(--ink))" }}>
              How we work
            </div>
            <div className="mono" style={{ fontSize: 11.5, color: "color-mix(in oklab, var(--bg) 50%, var(--ink))" }}>
              04 / steps
            </div>
          </div>
          <h2 style={{ color: "var(--bg)" }}>
            We work like an <span className="serif-italic" style={{ color: "var(--accent-2)" }}>extension</span> of your team.
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: 0,
            border: "1px solid color-mix(in oklab, var(--bg) 18%, var(--ink))",
            borderRadius: 22,
            overflow: "hidden",
          }}
          className="process-grid"
        >
          {STEPS.map((s, i) => (
            <div
              key={s.n}
              style={{
                padding: "36px 28px",
                borderRight: i < STEPS.length - 1 ? "1px solid color-mix(in oklab, var(--bg) 18%, var(--ink))" : "none",
                borderBottom: "1px solid color-mix(in oklab, var(--bg) 18%, var(--ink))",
                display: "flex",
                flexDirection: "column",
                minHeight: 280,
                position: "relative",
              }}
              className="process-step"
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 38 }}>
                <span className="mono" style={{ fontSize: 11, color: "color-mix(in oklab, var(--bg) 55%, var(--ink))", letterSpacing: ".1em" }}>
                  {s.n}
                </span>
                <span style={{ width: 28, height: 1, background: "var(--accent)" }} />
              </div>
              <h3 className="display" style={{ fontSize: 36, lineHeight: 1, margin: 0, marginBottom: 14 }}>
                {s.name}
              </h3>
              <p style={{ fontSize: 14.5, color: "color-mix(in oklab, var(--bg) 75%, var(--ink))", lineHeight: 1.55, margin: 0, marginBottom: 24 }}>
                {s.body}
              </p>
              <div style={{ marginTop: "auto" }}>
                <div className="mono" style={{ fontSize: 10.5, color: "color-mix(in oklab, var(--bg) 65%, var(--ink))", textTransform: "uppercase", letterSpacing: ".12em", marginBottom: 6 }}>
                  output
                </div>
                <div className="mono" style={{ fontSize: 12.5, color: "var(--accent-2)" }}>
                  {s.out}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media (min-width: 900px) {
          .process-grid { grid-template-columns: repeat(4, 1fr) !important; }
          .process-step { border-bottom: none !important; }
        }
      ` }} />
    </section>
  );
}

export { Process, STEPS };
