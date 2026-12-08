import React from "react";
import { SITE } from "../data/site.js";
import { STEPS } from "../components/process.jsx";
import { Layout, PageHeader, Band, SectionTitle, CardGrid, Steps, CtaBand } from "../components/page-parts.jsx";

const PRINCIPLES = [
  {
    title: "Watch the work first",
    body: "We sit with your team before we write a line of code. Software that fits how work actually happens beats software that asks people to change for it.",
  },
  {
    title: "Humans stay in the loop",
    body: "Every agent we ship has clear escalation paths and approval steps for anything consequential. The goal is to give people their time back, not to take them out of the decisions that matter.",
  },
  {
    title: "Smallest useful thing, first",
    body: "We start with the one workflow where an agent can take the most load safely, ship it, measure it, and expand from there.",
  },
  {
    title: "Shadow mode before switch-over",
    body: "New agents run side by side with your team first. We only flip them on when the results show it's safe — then we keep tuning.",
  },
  {
    title: "We use what we ship",
    body: "Our own products, Agentic Dialog and FinSight, are built on the same patterns we use for clients. If it isn't good enough for us, it isn't good enough for you.",
  },
  {
    title: "AI where it helps, classical where it doesn't",
    body: "Not every problem needs a language model. We pick the simplest technology that reliably does the job.",
  },
];

export default function About({ breadcrumbs }) {
  return (
    <Layout>
      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow={`About Sparktrum · est. ${SITE.foundingYear}`}
        title="We build the systems that take busywork off your team."
        lede={`Sparktrum is an AI automation and software studio based in ${SITE.locality}, ${SITE.regionName}, with a global engineering team. Since ${SITE.foundingYear} we've designed and shipped production software for logistics, retail, marketplaces, healthcare commerce and manufacturing — and today we build the AI agents that automate the repetitive work inside those businesses.`}
      />

      <section style={{ background: "var(--accent)", color: "#fff", position: "relative", overflow: "hidden" }}>
        <div aria-hidden style={{ position: "absolute", inset: 0, background: "radial-gradient(800px 400px at 90% 50%, var(--accent-2), transparent 60%)", opacity: 0.55, pointerEvents: "none" }} />
        <div className="wrap" style={{ paddingTop: 88, paddingBottom: 88, position: "relative" }}>
          <h2 className="mono" style={{ margin: "0 0 24px", fontSize: 11.5, fontWeight: 400, letterSpacing: ".14em", textTransform: "uppercase", color: "rgba(255,255,255,.85)" }}>
            Why we exist
          </h2>
          <p className="display" style={{ fontSize: "clamp(32px, 4.4vw, 64px)", lineHeight: 1.05, margin: 0, maxWidth: "24ch", color: "#fff" }}>
            Every business has a list of tasks <span className="serif-italic" style={{ color: "#0B1A2E" }}>no one</span> should have been doing in the first place.{" "}
            <span style={{ color: "var(--accent-2)" }}>We come for those.</span>
          </p>
        </div>
      </section>

      <Band>
        <div className="about-stats" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 28 }}>
          {[
            ["7+", "years building"],
            ["24", "products shipped"],
            ["6", "industries"],
            [SITE.foundingYear, "founded"],
          ].map(([n, l]) => (
            <div key={l}>
              <div className="display" style={{ fontSize: 56, lineHeight: 1, marginBottom: 8 }}>{n}</div>
              <div className="mono" style={{ fontSize: 11, color: "var(--ink-3)", textTransform: "uppercase", letterSpacing: ".1em" }}>{l}</div>
            </div>
          ))}
        </div>
        <style dangerouslySetInnerHTML={{ __html: `@media (min-width: 800px) { .about-stats { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; } }` }} />
      </Band>

      <Band tone="alt">
        <SectionTitle kicker="How we think">Principles we build by</SectionTitle>
        <CardGrid items={PRINCIPLES} />
      </Band>

      <Band>
        <SectionTitle kicker="How we work">We work like an extension of your team.</SectionTitle>
        <Steps steps={STEPS.map((s) => [s.name, s.body])} />
      </Band>

      <Band tone="alt">
        <SectionTitle kicker="What we do">Services and products</SectionTitle>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, borderTop: "1px solid var(--border)", maxWidth: 900 }}>
          {[
            ["/services/ai-automation/", "AI process automation", "Agents that handle customer inquiries, invoices, lead qualification and data entry end-to-end."],
            ["/services/software-development/", "Software design & development", "Web, mobile and enterprise software, marketplaces and e-commerce."],
            ["/products/agentic-dialog/", "Agentic Dialog", "Our omnichannel AI customer service agent."],
            ["/products/finsight/", "FinSight", "Autonomous financial intelligence for SMBs — open for design partners."],
            ["/work/", "Case studies", "What we've built, and why it mattered."],
          ].map(([href, t, d]) => (
            <li key={href} style={{ borderBottom: "1px solid var(--border)" }}>
              <a href={href} className="about-link" style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 16, padding: "20px 0", alignItems: "center" }}>
                <span>
                  <span className="display" style={{ fontSize: 26, display: "block", lineHeight: 1.1 }}>{t}</span>
                  <span style={{ color: "var(--ink-2)", fontSize: 15 }}>{d}</span>
                </span>
                <span aria-hidden style={{ color: "var(--accent)", fontSize: 20 }}>→</span>
              </a>
            </li>
          ))}
        </ul>
        <style dangerouslySetInnerHTML={{ __html: `.about-link:hover .display { color: var(--accent); }` }} />
      </Band>

      <CtaBand />
    </Layout>
  );
}
