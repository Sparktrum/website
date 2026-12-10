// Shared building blocks for the inner pages (services, products, case studies, legal).

import React from "react";
import { Nav } from "./nav-hero.jsx";
import { Footer } from "./contact-footer.jsx";

export function Layout({ children }) {
  return (
    <>
      <Nav />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}

// Visible breadcrumb trail; the matching BreadcrumbList JSON-LD is emitted by routes.jsx.
export function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="mono" style={{ fontSize: 11.5, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--ink-3)", marginBottom: 28 }}>
      <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexWrap: "wrap", gap: 8 }}>
        {items.map((it, i) => (
          <li key={it.path} style={{ display: "flex", gap: 8 }}>
            {i < items.length - 1 ? (
              <>
                <a href={it.path} style={{ color: "var(--ink-3)" }}>{it.name}</a>
                <span aria-hidden>/</span>
              </>
            ) : (
              <span aria-current="page" style={{ color: "var(--ink-2)" }}>{it.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHeader({ breadcrumbs, eyebrow, title, lede, children }) {
  return (
    <section style={{ position: "relative", paddingBottom: 72 }}>
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(900px 500px at 85% -10%, var(--accent-soft), transparent 60%), radial-gradient(700px 400px at -10% 60%, color-mix(in oklab, var(--accent-2) 16%, transparent), transparent 65%)",
          pointerEvents: "none",
          zIndex: -1,
        }}
      />
      <div className="wrap" style={{ paddingTop: 40 }}>
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        {eyebrow && (
          <div className="eyebrow label-dot" style={{ marginBottom: 24 }}>
            {eyebrow}
          </div>
        )}
        <h1 className="display" style={{ margin: 0, fontSize: "clamp(44px, 6.4vw, 96px)", maxWidth: "18ch" }}>
          {title}
        </h1>
        {lede && (
          <p style={{ marginTop: 28, marginBottom: 0, fontSize: "clamp(17px, 1.4vw, 20px)", color: "var(--ink-2)", maxWidth: "60ch", lineHeight: 1.5 }}>
            {lede}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}

export function SectionTitle({ kicker, children, id }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 36 }}>
      {kicker && <div className="eyebrow label-dot">{kicker}</div>}
      <h2 id={id} className="display" style={{ margin: 0, fontSize: "clamp(34px, 4.2vw, 60px)", lineHeight: 1, letterSpacing: "-0.015em", maxWidth: "22ch" }}>
        {children}
      </h2>
    </div>
  );
}

export function Band({ children, tone = "plain", style }) {
  const bg = tone === "alt" ? "var(--bg-2)" : tone === "dark" ? "var(--ink)" : "var(--bg)";
  const color = tone === "dark" ? "var(--bg)" : "var(--ink)";
  return (
    <section style={{ background: bg, color, borderTop: "1px solid var(--border)", ...style }}>
      <div className="wrap" style={{ padding: "88px var(--pad)" }}>{children}</div>
    </section>
  );
}

// Grid of titled cards — used for use cases, features, "what's included".
export function CardGrid({ items, columns = 3 }) {
  return (
    <div className={`card-grid cols-${columns}`} style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16 }}>
      {items.map((it) => (
        <article key={it.title} className="card" style={{ padding: "28px 26px" }}>
          {it.kicker && (
            <div className="mono" style={{ fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--ink-3)", marginBottom: 14 }}>
              {it.kicker}
            </div>
          )}
          <h3 style={{ margin: 0, marginBottom: 10, fontSize: 19, fontWeight: 600, lineHeight: 1.25 }}>{it.title}</h3>
          <p style={{ margin: 0, color: "var(--ink-2)", fontSize: 15, lineHeight: 1.6 }}>{it.body}</p>
        </article>
      ))}
      <style dangerouslySetInnerHTML={{ __html: `
        @media (min-width: 700px) { .card-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (min-width: 1000px) {
          .card-grid.cols-3 { grid-template-columns: repeat(3, 1fr) !important; }
          .card-grid.cols-4 { grid-template-columns: repeat(4, 1fr) !important; }
        }
      ` }} />
    </div>
  );
}

// Numbered steps row (process / how it works).
export function Steps({ steps }) {
  return (
    <ol className="steps-grid" style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "1fr", gap: 16 }}>
      {steps.map(([name, body], i) => (
        <li key={name} className="card" style={{ padding: "28px 26px" }}>
          <div className="mono" style={{ fontSize: 11.5, color: "var(--accent-ink)", marginBottom: 18 }}>{String(i + 1).padStart(2, "0")}</div>
          <h3 className="display" style={{ margin: 0, marginBottom: 10, fontSize: 30, lineHeight: 1 }}>{name}</h3>
          <p style={{ margin: 0, color: "var(--ink-2)", fontSize: 15, lineHeight: 1.6 }}>{body}</p>
        </li>
      ))}
      <style dangerouslySetInnerHTML={{ __html: `
        @media (min-width: 700px) { .steps-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (min-width: 1000px) { .steps-grid { grid-template-columns: repeat(4, 1fr) !important; } }
      ` }} />
    </ol>
  );
}

// FAQ list using native <details> — answers are in the HTML for crawlers even when collapsed.
export function FaqList({ faqs }) {
  return (
    <div style={{ borderTop: "1px solid var(--border)", maxWidth: 900 }}>
      {faqs.map((f, i) => (
        <details key={f.q} className="faq" open={i === 0} style={{ borderBottom: "1px solid var(--border)" }}>
          <summary
            style={{
              cursor: "pointer",
              listStyle: "none",
              padding: "22px 0",
              display: "flex",
              justifyContent: "space-between",
              gap: 20,
              alignItems: "baseline",
            }}
          >
            <h3 style={{ margin: 0, fontSize: 19, fontWeight: 600, lineHeight: 1.35 }}>{f.q}</h3>
            <span aria-hidden className="faq-icon mono" style={{ color: "var(--accent)", fontSize: 18 }}>+</span>
          </summary>
          <p style={{ margin: 0, padding: "0 0 24px", color: "var(--ink-2)", fontSize: 16, lineHeight: 1.65, maxWidth: "70ch" }}>{f.a}</p>
        </details>
      ))}
      <style dangerouslySetInnerHTML={{ __html: `
        .faq summary::-webkit-details-marker { display: none; }
        .faq[open] .faq-icon { transform: rotate(45deg); }
        .faq-icon { transition: transform .25s ease; display: inline-block; }
      ` }} />
    </div>
  );
}

export function CtaBand({ title = "Tell us where your team is stuck.", body, primary = { href: "/#contact", label: "Start a project" }, secondary }) {
  return (
    <section style={{ background: "var(--accent)", color: "#fff", position: "relative", overflow: "hidden" }}>
      <div aria-hidden style={{ position: "absolute", inset: 0, background: "radial-gradient(800px 400px at 90% 50%, var(--accent-2), transparent 60%)", opacity: 0.55, pointerEvents: "none" }} />
      <div className="wrap" style={{ padding: "88px var(--pad)", position: "relative", display: "flex", flexDirection: "column", gap: 24, alignItems: "flex-start" }}>
        <h2 className="display" style={{ margin: 0, fontSize: "clamp(36px, 5vw, 72px)", lineHeight: 1.02, maxWidth: "20ch", color: "#fff" }}>
          {title}
        </h2>
        {body && <p style={{ margin: 0, fontSize: 18, maxWidth: "52ch", color: "rgba(255,255,255,.9)" }}>{body}</p>}
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a href={primary.href} className="btn btn-dark">
            {primary.label} <span className="arr">→</span>
          </a>
          {secondary && (
            <a href={secondary.href} className="btn" style={{ border: "1px solid rgba(255,255,255,.6)", color: "#fff" }} {...(secondary.external ? { target: "_blank", rel: "noopener" } : {})}>
              {secondary.label}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

// Compact case-study cards linking to /work/<slug>/.
export function CaseCards({ cases }) {
  return (
    <div className="case-cards" style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16 }}>
      {cases.map((c) => (
        <a key={c.slug} href={`/work/${c.slug}/`} className="card case-card" style={{ padding: "28px 26px", display: "flex", flexDirection: "column", gap: 12, transition: "border-color .2s ease, transform .2s ease" }}>
          <div className="mono" style={{ fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--ink-3)" }}>
            {c.sector} · {c.year}
          </div>
          <h3 className="display" style={{ margin: 0, fontSize: 30, lineHeight: 1.05 }}>{c.client}</h3>
          <p style={{ margin: 0, color: "var(--ink-2)", fontSize: 15, lineHeight: 1.55 }}>{c.title}</p>
          <span style={{ marginTop: "auto", paddingTop: 8, color: "var(--accent-ink)", fontSize: 14, fontWeight: 500 }}>
            Read the case study <span aria-hidden>→</span>
          </span>
        </a>
      ))}
      <style dangerouslySetInnerHTML={{ __html: `
        .case-card:hover { border-color: var(--accent); transform: translateY(-2px); }
        @media (min-width: 700px) { .case-cards { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (min-width: 1000px) { .case-cards { grid-template-columns: repeat(3, 1fr) !important; } }
      ` }} />
    </div>
  );
}
