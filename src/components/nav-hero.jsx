// Nav, Hero and client strip

import React, { useState, useEffect } from "react";
import { AutomationPanel, OpsTerminal, ReclaimedPanel, OrchestrationPanel, HeroCarousel } from "./hero-variants.jsx";

function SparkMark({ size = 22, color }) {
  const id = React.useId();
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden>
      <defs>
        <linearGradient id={`g-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFB429" />
          <stop offset="50%" stopColor="#F26B1F" />
          <stop offset="100%" stopColor="#E94B22" />
        </linearGradient>
      </defs>
      <path
        d="M20 2 L22.4 14.5 L28.6 5.4 L25.5 17.5 L37 9.2 L29.6 19.6 L40 20 L29.6 20.4 L37 30.8 L25.5 22.5 L28.6 34.6 L22.4 25.5 L20 38 L17.6 25.5 L11.4 34.6 L14.5 22.5 L3 30.8 L10.4 20.4 L0 20 L10.4 19.6 L3 9.2 L14.5 17.5 L11.4 5.4 L17.6 14.5 Z"
        fill={color || `url(#g-${id})`} />
      <circle cx="20" cy="20" r="3" fill="var(--bg)" />
    </svg>);

}

const NAV_LINKS = [
  ["Services", "/#services"],
  ["Products", "/#products"],
  ["Work", "/work/"],
  ["Insights", "/blog/"],
  ["About", "/about/"],
  ["Contact", "/#contact"]];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 30,
        background: solid ? "color-mix(in oklab, var(--bg) 94%, transparent)" : "transparent",
        backdropFilter: solid ? "saturate(140%) blur(14px)" : "none",
        WebkitBackdropFilter: solid ? "saturate(140%) blur(14px)" : "none",
        borderBottom: `1px solid ${solid ? "var(--border)" : "transparent"}`,
        transition: "all .25s ease"
      }}>
      <a href="#main" className="skip-link">Skip to content</a>
      <div
        className="wrap"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 72
        }}>
        <a href="/" aria-label="Sparktrum home" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <img
            src="/logo.png"
            alt="Sparktrum"
            width="134"
            height="50"
            style={{ display: "block", width: "134px", height: "50px", objectFit: "contain" }} />
        </a>

        <nav
          aria-label="Main"
          className="main-nav"
          style={{
            display: "flex",
            gap: 32,
            fontSize: 14.5,
            color: "var(--ink-2)"
          }}>
          {NAV_LINKS.map(([label, href]) =>
          <a key={href} href={href} className="nav-link" style={{ position: "relative", padding: "8px 0" }}>
              {label}
            </a>
          )}
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <a href="/#contact" className="btn btn-primary nav-cta" style={{ padding: "10px 18px" }}>
            Start a project
            <span className="arr">→</span>
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
            style={{
              width: 44, height: 44, borderRadius: 99,
              border: "1px solid var(--border-2)", background: "var(--bg)",
              color: "var(--ink)", fontSize: 18, lineHeight: 1,
              display: "none", placeItems: "center"
            }}>
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        className="mobile-nav"
        hidden={!open}
        style={{ borderTop: "1px solid var(--border)", background: "var(--bg)" }}>
        <div className="wrap" style={{ display: "flex", flexDirection: "column", padding: "8px var(--pad) 20px" }}>
          {NAV_LINKS.map(([label, href]) =>
          <a
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className="display"
            style={{ fontSize: 28, padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
              {label}
            </a>
          )}
          <a href="/#contact" onClick={() => setOpen(false)} className="btn btn-primary" style={{ marginTop: 20, justifyContent: "center" }}>
            Start a project <span className="arr">→</span>
          </a>
        </div>
      </nav>

      <style dangerouslySetInnerHTML={{ __html: `
        .nav-link::after {
          content: ""; position: absolute; left: 0; right: 0; bottom: 2px;
          height: 1px; background: var(--ink); transform: scaleX(0); transform-origin: left;
          transition: transform .25s ease;
        }
        .nav-link:hover::after { transform: scaleX(1); }
        @media (max-width: 1000px) {
          .main-nav { display: none !important; }
          .nav-toggle { display: grid !important; }
        }
        @media (max-width: 480px) { .nav-cta { display: none !important; } }
        @media (min-width: 1001px) { .mobile-nav { display: none !important; } }
      ` }} />
    </header>);

}

/* ----------------------- Hero ----------------------- */

function Hero({ variant = "drain", panel = "carousel" }) {
  const isCarousel = panel === "carousel";
  const Panel =
    panel === "ops" ? OpsTerminal :
    panel === "reclaimed" ? ReclaimedPanel :
    panel === "graph" ? OrchestrationPanel :
    panel === "index" ? AutomationPanel :
    HeroCarousel;

  const eyebrowLabel =
    isCarousel ? "↓ The work, on autopilot" :
    panel === "ops" ? "↓ Live ops · real time" :
    panel === "reclaimed" ? "↓ Hours reclaimed, this quarter" :
    panel === "graph" ? "↓ How an agent thinks" :
    "↓ AI automation, in numbers";

  const footerLabel =
    isCarousel ? null :
    panel === "ops" ? "streaming · 6 deployments" :
    panel === "reclaimed" ? "composite Q2 / 2026" :
    panel === "graph" ? "live trace · ticket #4291" :
    "auto-cycle · 4 workflows";

  return (
    <section id="top" style={{ paddingTop: 24, paddingBottom: 80, position: "relative" }}>
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
          "radial-gradient(900px 500px at 85% -10%, var(--accent-soft), transparent 60%), radial-gradient(700px 400px at -10% 60%, color-mix(in oklab, var(--accent-2) 22%, transparent), transparent 65%)",
          pointerEvents: "none",
          zIndex: -1
        }} />
      <div className="wrap" style={{ paddingTop: 32 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: 56,
            alignItems: "center"
          }}
          className="hero-grid">
          <div>
            <h1 className="display" style={{ margin: 0, fontSize: "clamp(48px, 7.4vw, 116px)" }}>
              <span className="eyebrow label-dot" style={{ display: "block", marginBottom: 28, lineHeight: 1.55, letterSpacing: "0.12em" }}>
                AI automation agency · Atlanta, GA · Global team
              </span>
              {variant === "minimal" ?
              <>
                  Less busywork.
                  <br /><span className="serif-italic" style={{ color: "var(--accent)" }}>More signal.</span>
                </> :
              <>
                  Automate the work
                  <br />that <span className="serif-italic" style={{ color: "var(--accent)" }}>drains</span> your team.
                </>
              }
            </h1>

            <p
              style={{
                marginTop: 28,
                fontSize: "clamp(17px, 1.4vw, 20px)",
                color: "var(--ink-2)",
                maxWidth: "44ch",
                lineHeight: 1.5
              }}>
              We design and build AI agents that handle the repetitive work — fewer errors,
              faster turnaround, a fraction of the cost. Built around how your team actually operates.
            </p>

            {/* Pillar value props */}
            <div
              style={{
                marginTop: 32,
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: "14px 20px",
                maxWidth: 480
              }}>
              {[
              ["↘", "Less error", "99.4% field accuracy"],
              ["⚡", "Less time", "Seconds, not hours"],
              ["✓", "More accuracy", "Audit trail per task"],
              ["$", "Less cost", "~95% lower per task"]].
              map(([icon, t, sub]) =>
              <div key={t} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <span
                  style={{
                    width: 28, height: 28,
                    borderRadius: 8,
                    background: "var(--accent-soft)",
                    color: "var(--accent)",
                    display: "grid", placeItems: "center",
                    fontFamily: "var(--font-mono)",
                    fontSize: 13,
                    flexShrink: 0
                  }}>
                    {icon}
                  </span>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: "var(--ink)", lineHeight: 1.2 }}>
                      {t}
                    </div>
                    <div className="mono" style={{ fontSize: 10.5, color: "var(--ink-3)", marginTop: 2, letterSpacing: ".02em" }}>
                      {sub}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div style={{ marginTop: 36, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href="/#contact" className="btn btn-primary">
                Automate a workflow
                <span className="arr">→</span>
              </a>
              <a href="/products/agentic-dialog/" className="btn btn-ghost">
                See Agentic Dialog
              </a>
            </div>
          </div>

          <div style={{ position: "relative" }}>
            <div
              className="mono"
              style={{
                position: "absolute",
                top: -28, left: 8,
                fontSize: 11,
                color: "var(--ink-3)",
                letterSpacing: ".12em",
                textTransform: "uppercase"
              }}>
              {eyebrowLabel}
            </div>
            <Panel />
            {footerLabel && (
              <div
                className="mono"
                style={{
                  position: "absolute",
                  bottom: -28, right: 8,
                  fontSize: 11,
                  color: "var(--ink-3)",
                  letterSpacing: ".08em"
                }}>
                {footerLabel}
              </div>
            )}
          </div>
        </div>

        {/* Stat strip under hero */}
        <div
          style={{
            marginTop: 96,
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: 28,
            paddingTop: 36,
            borderTop: "1px solid var(--border)"
          }}
          className="stat-strip">
          {[
          ["7+", "years building"],
          ["24", "products shipped"],
          ["6", "industries"],
          ["95%", "cost reduction"]].
          map(([n, l]) =>
          <div key={l}>
              <div className="display" style={{ fontSize: 56, lineHeight: 1, marginBottom: 8, letterSpacing: "-0.02em" }}>
                {n}
              </div>
              <div className="mono" style={{ fontSize: 11, color: "var(--ink-3)", textTransform: "uppercase", letterSpacing: ".1em" }}>
                {l}
              </div>
            </div>
          )}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media (min-width: 1000px) {
          .hero-grid { grid-template-columns: 1.05fr 0.95fr !important; gap: 80px !important; }
        }
        @media (max-width: 720px) {
          .stat-strip { grid-template-columns: repeat(2, 1fr) !important; gap: 24px !important; }
        }
      ` }} />
    </section>);

}

/* Clients strip */
function ClientStrip() {
  const clients = ["Syala Collections", "Pulseuniform", "Farjazz", "Rajby", "VanWala", "Volkswagen"];
  return (
    <section style={{ padding: "24px 0 32px", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
      <div className="wrap" style={{ display: "flex", alignItems: "center", gap: 40, flexWrap: "wrap", justifyContent: "space-between" }}>
        <div className="mono" style={{ fontSize: 11, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--ink-3)" }}>
          Building with teams at
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px 40px", alignItems: "center" }}>
          {clients.map((c) =>
          <span
            key={c}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 22,
              color: "var(--ink-2)",
              fontStyle: c.includes("Volkswagen") ? "italic" : "normal"
            }}>
              {c}
            </span>
          )}
        </div>
      </div>
    </section>);

}

export { Nav, Hero, ClientStrip, SparkMark };
