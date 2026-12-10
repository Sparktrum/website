import React from "react";
import { CASES } from "../data/cases.js";
import { Layout, PageHeader, Band, SectionTitle, CaseCards, CtaBand } from "../components/page-parts.jsx";

export default function CaseStudyPage({ slug, breadcrumbs }) {
  const idx = CASES.findIndex((c) => c.slug === slug);
  const c = CASES[idx];
  const more = CASES.filter((x) => x.slug !== slug).slice(0, 3);

  return (
    <Layout>
      <article>
        <PageHeader
          breadcrumbs={breadcrumbs}
          eyebrow={`Case study · ${c.sector}`}
          title={<>{c.client}: <span className="serif-italic">{c.title.replace(/\.$/, "")}</span></>}
          lede={c.summary}
        >
          <dl className="case-facts" style={{ margin: "40px 0 0", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 24, maxWidth: 720, paddingTop: 28, borderTop: "1px solid var(--border)" }}>
            {[
              ["Client", c.client],
              ["Sector", c.sector],
              ["Year", c.year],
              ["Stack", c.stack.join(", ")],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="mono" style={{ fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--ink-3)", marginBottom: 6 }}>{k}</dt>
                <dd style={{ margin: 0, fontSize: 15.5 }}>{v}</dd>
              </div>
            ))}
          </dl>
          <style dangerouslySetInnerHTML={{ __html: `@media (min-width: 800px) { .case-facts { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; } }` }} />
        </PageHeader>

        <Band tone="alt">
          <div className="case-body" style={{ display: "grid", gridTemplateColumns: "1fr", gap: 48 }}>
            <div>
              <SectionTitle kicker="Outcome">What changed</SectionTitle>
              <p className="display serif-italic" style={{ margin: 0, fontSize: "clamp(28px, 3vw, 40px)", lineHeight: 1.15, color: "var(--accent-ink)", maxWidth: "24ch" }}>
                {c.outcome}
              </p>
            </div>
            <div>
              <h2 className="mono" style={{ fontSize: 12, fontWeight: 400, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--ink-3)", margin: "0 0 14px" }}>
                What we built
              </h2>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {c.features.map((f, i) => (
                  <li key={f} style={{ fontSize: 16.5, padding: "14px 0", borderTop: "1px solid var(--border)", display: "flex", gap: 16 }}>
                    <span className="mono" style={{ fontSize: 11.5, color: "var(--ink-3)", paddingTop: 3, minWidth: 24 }}>{String(i + 1).padStart(2, "0")}</span>
                    {f}
                  </li>
                ))}
              </ul>
              <h2 className="mono" style={{ fontSize: 12, fontWeight: 400, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--ink-3)", margin: "32px 0 12px" }}>
                Technology stack
              </h2>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexWrap: "wrap", gap: 8 }}>
                {c.stack.map((s) => (
                  <li key={s} className="mono" style={{ fontSize: 12, padding: "6px 12px", borderRadius: 99, border: "1px solid var(--border-2)", color: "var(--ink-2)" }}>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <style dangerouslySetInnerHTML={{ __html: `@media (min-width: 1000px) { .case-body { grid-template-columns: 0.9fr 1.1fr !important; gap: 80px !important; } }` }} />
        </Band>
        {c.images?.length > 0 && (
          <Band>
            <SectionTitle kicker="Screens">A look at what we built</SectionTitle>
            <div className="case-gallery" style={{ display: "grid", gridTemplateColumns: "1fr", gap: 20 }}>
              {c.images.map((img, i) => (
                <figure key={img.src} style={{ margin: 0 }}>
                  <img
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                    style={{ width: "100%", height: "auto", borderRadius: 18, border: "1px solid var(--border)" }}
                  />
                  {img.caption && <figcaption style={{ marginTop: 10, fontSize: 14, color: "var(--ink-3)" }}>{img.caption}</figcaption>}
                </figure>
              ))}
            </div>
            <style dangerouslySetInnerHTML={{ __html: `@media (min-width: 900px) { .case-gallery { grid-template-columns: repeat(2, 1fr) !important; } }` }} />
          </Band>
        )}
      </article>

      <Band>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", flexWrap: "wrap", gap: 16, marginBottom: 8 }}>
          <SectionTitle kicker="More work">Other case studies</SectionTitle>
          <a href="/work/" className="text-link" style={{ marginBottom: 36 }}>All case studies →</a>
        </div>
        <CaseCards cases={more} />
      </Band>

      <CtaBand title="Want results like this for your team?" />
    </Layout>
  );
}
