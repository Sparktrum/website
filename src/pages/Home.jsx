import React from "react";
import { Nav, Hero, ClientStrip } from "../components/nav-hero.jsx";
import { Services } from "../components/services.jsx";
import { Products } from "../components/products.jsx";
import { Work } from "../components/work.jsx";
import { Process } from "../components/process.jsx";
import { Voices } from "../components/voices.jsx";
import { Contact, Footer, MissionBand } from "../components/contact-footer.jsx";
import { FaqList } from "../components/page-parts.jsx";

export const HOME_FAQS = [
  {
    q: "What does Sparktrum do?",
    a: "Sparktrum is an AI automation and software studio. We design and build AI agents that take repetitive operational work off your team — customer service, invoicing, lead qualification, data entry — and we build custom web, mobile and enterprise software. We also build our own AI products: Agentic Dialog and FinSight.",
  },
  {
    q: "Where is Sparktrum based?",
    a: "We're based in Atlanta, Georgia, with a global engineering team, and we work with clients across North America, the Middle East and South Asia.",
  },
  {
    q: "How does an AI automation project start?",
    a: "With a free 30-minute call. We listen, ask a lot of questions and tell you honestly whether we can help. If there's a fit, we spend about a week mapping your workflows, then build in two-week sprints and launch in shadow mode before switching over.",
  },
  {
    q: "Do your AI agents work with our existing systems?",
    a: "Yes. Agents connect to the CRM, helpdesk, accounting, ERP and databases you already use, and escalate to a person with full context whenever a case needs human judgment.",
  },
];

function HomeFaq() {
  return (
    <section id="faq" style={{ borderTop: "1px solid var(--border)" }}>
      <div className="wrap">
        <div className="section-head">
          <div className="meta">
            <div className="eyebrow label-dot">FAQ</div>
          </div>
          <h2>
            Questions we <span className="serif-italic">get asked a lot.</span>
          </h2>
        </div>
        <div style={{ paddingBottom: 96 }}>
          <FaqList faqs={HOME_FAQS} />
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <ClientStrip />
        <Services />
        <Products />
        <Work />
        <MissionBand />
        <Process />
        <Voices />
        <HomeFaq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
