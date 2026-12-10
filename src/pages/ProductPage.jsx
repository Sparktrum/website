import React from "react";
import { PRODUCT_PAGES } from "../data/products.js";
import { SITE } from "../data/site.js";
import { ChatDemo } from "../components/chat-demo.jsx";
import { Layout, PageHeader, Band, SectionTitle, CardGrid, Steps, FaqList, CtaBand } from "../components/page-parts.jsx";

export default function ProductPage({ slug, breadcrumbs }) {
  const p = PRODUCT_PAGES[slug];
  const isDialog = slug === "agentic-dialog";
  const other = isDialog ? PRODUCT_PAGES.finsight : PRODUCT_PAGES["agentic-dialog"];

  return (
    <Layout>
      <PageHeader breadcrumbs={breadcrumbs} eyebrow={p.eyebrow} title={p.h1} lede={p.lede}>
        <div className="mono" style={{ marginTop: 24, fontSize: 11.5, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--accent-ink)" }}>
          Status · {p.status}
        </div>
        <div style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
          {isDialog ? (
            <>
              <a href={SITE.agenticDialogDemo} target="_blank" rel="noopener" className="btn btn-primary">
                Open the live demo <span className="arr">→</span>
              </a>
              <a href="/#contact" className="btn btn-ghost">Pilot it with your team</a>
            </>
          ) : (
            <a href="/#contact" className="btn btn-primary">
              Become a design partner <span className="arr">→</span>
            </a>
          )}
        </div>
      </PageHeader>

      {isDialog && (
        <Band tone="alt">
          <div className="demo-grid" style={{ display: "grid", gridTemplateColumns: "1fr", gap: 40, alignItems: "center" }}>
            <div>
              <SectionTitle kicker="See it work">A real request, resolved end-to-end.</SectionTitle>
              <p style={{ margin: 0, color: "var(--ink-2)", fontSize: 17, lineHeight: 1.6, maxWidth: "46ch" }}>
                A customer asks about a late order on WhatsApp. Agentic Dialog looks up the order, finds it at the hub, reroutes the
                delivery through the shipping API after the customer confirms, and closes the request — no ticket, no handoff.
              </p>
            </div>
            <div>
              <ChatDemo />
            </div>
          </div>
          <style dangerouslySetInnerHTML={{ __html: `@media (min-width: 1000px) { .demo-grid { grid-template-columns: 1fr 1fr !important; gap: 64px !important; } }` }} />
        </Band>
      )}

      <Band>
        <SectionTitle kicker="Features">{isDialog ? "Built to resolve, not to deflect." : "What FinSight will do for you."}</SectionTitle>
        <CardGrid columns={isDialog ? 3 : 4} items={p.features.map(([kicker, title, body]) => ({ kicker, title, body }))} />
      </Band>

      <Band tone="alt">
        <SectionTitle kicker="How it works">{isDialog ? "Route, retrieve, act, respond." : "Connect, understand, alert, answer."}</SectionTitle>
        <Steps steps={p.howItWorks} />
      </Band>

      <section id="faq" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="wrap" style={{ padding: "88px var(--pad)" }}>
          <SectionTitle kicker="FAQ">{p.name}: frequently asked questions</SectionTitle>
          <FaqList faqs={p.faqs} />
        </div>
      </section>

      <Band tone="alt">
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 20 }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 10 }}>Also from Sparktrum</div>
            <div className="display" style={{ fontSize: 36, lineHeight: 1.05 }}>{other.name}</div>
            <p style={{ margin: "8px 0 0", color: "var(--ink-2)", maxWidth: "56ch" }}>{other.lede}</p>
          </div>
          <a href={`/products/${other.slug}/`} className="btn btn-ghost">
            Explore {other.name} <span className="arr">→</span>
          </a>
        </div>
      </Band>

      <CtaBand
        title={isDialog ? "Put Agentic Dialog in front of your customers." : "Help us build the always-on CFO."}
        body={isDialog ? "We're running pilots with a small number of teams, connected to their real systems." : "We're looking for SMB design partners to shape FinSight around real finance workflows."}
        primary={{ href: "/#contact", label: isDialog ? "Start a pilot" : "Become a design partner" }}
        secondary={isDialog ? { href: SITE.agenticDialogDemo, label: "Open the live demo", external: true } : undefined}
      />
    </Layout>
  );
}
