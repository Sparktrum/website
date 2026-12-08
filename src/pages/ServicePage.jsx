import React from "react";
import { SERVICE_PAGES } from "../data/services.js";
import { CASES } from "../data/cases.js";
import { STEPS } from "../components/process.jsx";
import { Layout, PageHeader, Band, SectionTitle, CardGrid, Steps, FaqList, CtaBand, CaseCards } from "../components/page-parts.jsx";

export default function ServicePage({ slug, breadcrumbs }) {
  const s = SERVICE_PAGES[slug];
  const related = s.related.map((r) => CASES.find((c) => c.slug === r)).filter(Boolean);

  return (
    <Layout>
      <PageHeader breadcrumbs={breadcrumbs} eyebrow={s.eyebrow} title={s.h1} lede={s.lede}>
        <div style={{ marginTop: 36, display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a href="/#contact" className="btn btn-primary">
            Book a 30-minute call <span className="arr">→</span>
          </a>
          <a href="#faq" className="btn btn-ghost">Read the FAQ</a>
        </div>
      </PageHeader>

      <Band>
        <div className="prose" style={{ fontSize: 19, maxWidth: "62ch" }}>
          {s.intro.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </Band>

      <Band tone="alt">
        <SectionTitle kicker="What we build">
          {slug === "ai-automation" ? "Workflows we automate with AI agents" : "Software we design and build"}
        </SectionTitle>
        <CardGrid items={s.useCases} />
      </Band>

      <Band>
        <SectionTitle kicker="What's included">Everything it takes to ship — and keep it working.</SectionTitle>
        <CardGrid items={s.included.map(([title, body]) => ({ title, body }))} />
      </Band>

      <Band tone="alt">
        <SectionTitle kicker="How we work">From the first call to production.</SectionTitle>
        <Steps steps={STEPS.map((st) => [st.name, st.body])} />
      </Band>

      {related.length > 0 && (
        <Band>
          <SectionTitle kicker="Case studies">Related work</SectionTitle>
          <CaseCards cases={related} />
        </Band>
      )}

      <section id="faq" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="wrap" style={{ padding: "88px var(--pad)" }}>
          <SectionTitle kicker="FAQ">{s.name}: frequently asked questions</SectionTitle>
          <FaqList faqs={s.faqs} />
        </div>
      </section>

      <CtaBand body="The first conversation is a 30-minute call. We listen, ask a lot of questions, and tell you honestly whether we can help. No deck, no pitch." />
    </Layout>
  );
}
