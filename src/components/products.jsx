// Products section — Agentic Dialog (featured w/ chat demo) + FinSight

import React from "react";
import { ChatDemo } from "./chat-demo.jsx";
import { SITE } from "../data/site.js";

function Products() {
  return (
    <section id="products" style={{ background: "var(--bg-2)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
      <div className="wrap">
        <div className="section-head">
          <div className="meta">
            <div className="eyebrow label-dot">Our products</div>
            <div className="mono" style={{ fontSize: 11.5, color: "var(--ink-3)" }}>
              02 / in flight
            </div>
          </div>
          <h2>
            We use what we ship — <span className="serif-italic">and we ship what we use.</span>
          </h2>
        </div>

        {/* Featured: Agentic Dialog */}
        <article
          style={{
            background: "var(--bg)",
            border: "1px solid var(--border)",
            borderRadius: 24,
            padding: 36,
            marginBottom: 24,
            position: "relative",
            overflow: "hidden",
          }}
          className="featured-product"
        >
          <div aria-hidden
            style={{
              position: "absolute",
              top: -180, right: -180,
              width: 460, height: 460,
              background: "radial-gradient(circle, var(--accent-soft), transparent 65%)",
              pointerEvents: "none",
            }} />

          <div
            style={{ display: "grid", gridTemplateColumns: "1fr", gap: 36, position: "relative" }}
            className="featured-grid"
          >
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div className="mono" style={{ fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--ink-3)", marginBottom: 18 }}>
                Customer service · Flagship product
              </div>

              <h3 className="display" style={{ margin: 0, fontSize: "clamp(48px, 5.4vw, 76px)", lineHeight: 0.95, marginBottom: 18, letterSpacing: "-0.02em" }}>
                Agentic Dialog
              </h3>

              <p
                className="display"
                style={{
                  fontSize: "clamp(22px, 2vw, 28px)",
                  lineHeight: 1.15,
                  color: "var(--ink)",
                  margin: 0,
                  marginBottom: 18,
                  maxWidth: "22ch",
                }}
              >
                One brain across every <span className="serif-italic" style={{ color: "var(--accent)" }}>channel.</span>
              </p>

              <p style={{ color: "var(--ink-2)", fontSize: 15.5, lineHeight: 1.55, margin: 0, marginBottom: 28, maxWidth: "46ch" }}>
                An omnichannel agent that holds context across chat, voice, WhatsApp, SMS, and email —
                wired into your databases so it actually resolves things instead of triaging tickets.
                Watch it work, live.
              </p>

              {/* Feature table */}
              <div style={{ borderTop: "1px solid var(--border)", marginBottom: 28 }}>
                {[
                  ["Chat · Voice · WhatsApp · SMS · Email", "channels"],
                  ["Real-time database connection", "knowledge"],
                  ["Multi-language out of the box", "language"],
                  ["Human handoff with full context", "handoff"],
                  ["Custom business logic per tenant", "logic"],
                ].map(([label, key]) => (
                  <div
                    key={key}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "100px 1fr",
                      padding: "11px 0",
                      borderBottom: "1px solid var(--border)",
                      gap: 16,
                      alignItems: "baseline",
                    }}
                  >
                    <span className="mono" style={{ fontSize: 11, color: "var(--ink-3)", letterSpacing: ".06em", textTransform: "uppercase" }}>
                      {key}
                    </span>
                    <span style={{ fontSize: 14, color: "var(--ink)" }}>{label}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a
                  href={SITE.agenticDialogDemo}
                  target="_blank"
                  rel="noopener"
                  className="btn btn-primary"
                >
                  Open the live demo
                  <span className="arr">→</span>
                </a>
                <a href="/products/agentic-dialog/" className="btn btn-ghost">
                  How Agentic Dialog works
                </a>
              </div>
            </div>

            <div style={{ position: "relative" }}>
              <div
                className="mono"
                style={{
                  position: "absolute",
                  top: -22, left: 4,
                  fontSize: 11,
                  color: "var(--ink-3)",
                  letterSpacing: ".12em",
                  textTransform: "uppercase",
                }}
              >
                ↓ Live preview · scripted
              </div>
              <ChatDemo />
            </div>
          </div>
        </article>

        {/* FinSight — secondary */}
        <article
          style={{
            background: "var(--bg)",
            border: "1px solid var(--border)",
            borderRadius: 24,
            padding: 36,
            marginBottom: 96,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr", gap: 32 }}
            className="finsight-grid"
          >
            <div>
              <div className="mono" style={{ fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--ink-3)", marginBottom: 18 }}>
                Financial intelligence · Coming soon
              </div>

              <div style={{ display: "flex", alignItems: "baseline", gap: 18, marginBottom: 14, flexWrap: "wrap" }}>
                <h3 className="display" style={{ margin: 0, fontSize: "clamp(40px, 4.4vw, 60px)", lineHeight: 0.95, letterSpacing: "-0.015em" }}>
                  FinSight
                </h3>
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontStyle: "italic",
                    color: "var(--accent-ink)",
                    fontSize: "clamp(20px, 1.8vw, 24px)",
                  }}
                >
                  the always-on CFO
                </span>
              </div>

              <p style={{ color: "var(--ink-2)", fontSize: 15.5, lineHeight: 1.55, margin: 0, marginBottom: 24, maxWidth: "58ch" }}>
                Autonomous financial intelligence for SMBs — reads your books, your bank feed, your
                invoices, and surfaces the moves that matter. Open for design partners.
              </p>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a href="/#contact" className="btn btn-dark">
                  Join the design partner list
                  <span className="arr">→</span>
                </a>
                <a href="/products/finsight/" className="btn btn-ghost">
                  About FinSight
                </a>
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 12,
              }}
              className="finsight-tiles"
            >
              {[
                ["Cash position & runway", "Daily, automatic"],
                ["Anomaly detection", "Flags before they hurt"],
                ["Self-updating forecasts", "P&L, cashflow, AR"],
                ["Plain-English answers", "Ask, don't query"],
              ].map(([t, s]) => (
                <div
                  key={t}
                  style={{
                    padding: 16,
                    background: "var(--bg-2)",
                    border: "1px solid var(--border)",
                    borderRadius: 14,
                  }}
                >
                  <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 4 }}>{t}</div>
                  <div className="mono" style={{ fontSize: 10.5, color: "var(--ink-3)", letterSpacing: ".04em" }}>
                    {s}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media (min-width: 1000px) {
          .featured-grid { grid-template-columns: 1.05fr 0.95fr !important; gap: 56px !important; align-items: center; }
          .finsight-grid { grid-template-columns: 1.1fr 0.9fr !important; gap: 56px !important; align-items: center; }
        }
        @media (max-width: 560px) {
          .finsight-tiles { grid-template-columns: 1fr !important; }
        }
      ` }} />
    </section>
  );
}

export { Products };
