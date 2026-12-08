// Service pillars (home page cards) + the long-form service page content.

export const PILLARS = [
  {
    n: "01",
    kicker: "Process Automation",
    title: "Hand your repetitive work to an agent.",
    body:
      "We map the workflows that eat your team's week — ticket triage, invoice processing, customer onboarding — and build agents that handle them end-to-end with human escalation paths.",
    items: [
      "Workflow audit & cost mapping",
      "Multi-agent orchestration",
      "Human-in-the-loop escalation",
      "Connected to your existing systems",
    ],
    href: "/services/ai-automation/",
    linkLabel: "AI process automation",
  },
  {
    n: "02",
    kicker: "Software Design & Development",
    title: "The product engineering you've always wanted.",
    body:
      "Mobile, web, enterprise. Seven years of shipping production software for retail, logistics, and marketplaces. AI-augmented where it helps, classical where it doesn't.",
    items: [
      "Web & mobile applications",
      "Enterprise systems & dashboards",
      "Marketplace & e-commerce builds",
      "API and data infrastructure",
    ],
    href: "/services/software-development/",
    linkLabel: "Software development",
  },
  {
    n: "03",
    kicker: "AI Products",
    title: "Our own bets on what's next.",
    body:
      "We use what we ship. Agentic Dialog (omnichannel AI customer service) is in prototyping. FinSight (autonomous financial intelligence for SMBs) is in ideation. Both are open for design partners.",
    items: [
      "Agentic Dialog — customer service",
      "FinSight — financial intelligence",
      "Design partner program",
      "Co-build with us",
    ],
    href: "/products/agentic-dialog/",
    linkLabel: "Our AI products",
  },
];

export const SERVICE_PAGES = {
  "ai-automation": {
    slug: "ai-automation",
    name: "AI Process Automation",
    eyebrow: "Service · AI process automation",
    h1: "AI process automation that takes the busywork off your team.",
    lede:
      "We design and build AI agents that handle repetitive operational work end-to-end — customer inquiries, invoice processing, lead qualification, data entry — connected to the systems you already run, with a human in the loop wherever it matters.",
    intro: [
      "Most teams don't need a moonshot. They need the forty small, repetitive tasks that fill every week handled reliably, so people can spend their time on the work that actually moves the business.",
      "Sparktrum maps those workflows, measures what they cost you today, and builds agentic systems that do the work — not chatbots that triage it. Every agent we ship has clear escalation paths, an audit trail per task, and observability from day one.",
    ],
    useCases: [
      {
        title: "Customer inquiries",
        body: "Agents that answer, look things up in your order and CRM systems, take actions like reroutes or refunds, and hand off to a person with full context when a case needs one.",
      },
      {
        title: "Invoice & AP processing",
        body: "Extract, validate and post invoices into your accounting system, flag mismatches against POs, and route exceptions to the right approver.",
      },
      {
        title: "Lead qualification",
        body: "Reply to inbound leads in seconds, ask the qualifying questions your SDRs would, enrich the record and book the hot ones straight onto a calendar.",
      },
      {
        title: "Data entry & extraction",
        body: "Pull structured records out of emails, PDFs, forms and spreadsheets and write them into the systems of record — with field-level validation.",
      },
      {
        title: "Onboarding & back-office ops",
        body: "Customer and employee onboarding checklists, document collection, account setup and the follow-ups nobody remembers to send.",
      },
      {
        title: "Reporting & internal answers",
        body: "Agents that assemble recurring reports and answer plain-English questions about your operational data, so nobody has to dig through dashboards.",
      },
    ],
    included: [
      ["Workflow audit & cost mapping", "We sit with your team, map every step and system, and put a number on what each workflow costs you today."],
      ["Multi-agent orchestration", "Routers, tool-using agents, memory and knowledge retrieval composed into one system that plans and acts."],
      ["Human-in-the-loop escalation", "Explicit hand-off rules, approval steps for risky actions, and full context passed to the person who picks it up."],
      ["Integrations with your stack", "CRMs, helpdesks, ERPs, accounting tools, databases and internal APIs — the agent works where your data already lives."],
      ["Shadow-mode rollout", "Agents run side-by-side with your team first, so you can compare results before anything goes live."],
      ["Observability & tuning", "Per-task traces, error and escalation dashboards, and ongoing tuning after launch."],
    ],
    faqs: [
      {
        q: "What kinds of work can AI agents realistically automate?",
        a: "Repetitive, rules-heavy work with clear inputs and outputs is the best fit: customer inquiries, invoice processing, lead qualification, data entry, onboarding and recurring reporting. During the audit we rank your workflows by volume, cost and risk, and start with the one where an agent can take the most load safely.",
      },
      {
        q: "Will the agent replace my team?",
        a: "No — it removes the repetitive part of their week. Every agent we build has human-in-the-loop escalation, and we design the hand-offs with the people who do the work today. The goal is that your team spends its time on judgment, not copy-paste.",
      },
      {
        q: "How long does an automation project take?",
        a: "We start with roughly a week of listening and workflow mapping, then build in two-week sprints with weekly demos. Agents go live in shadow mode first, and we only switch them over once the side-by-side results show it's safe.",
      },
      {
        q: "Does it work with the software we already use?",
        a: "Yes. We connect agents to your existing systems — CRM, helpdesk, accounting, ERP, databases and internal APIs — rather than asking you to change how your operation runs.",
      },
      {
        q: "What does an AI automation project cost?",
        a: "It depends on the number of workflows and systems involved. The first conversation is a free 30-minute call where we listen, ask questions and tell you honestly whether we can help — then we scope the work before anything is built.",
      },
    ],
    related: ["vanwala", "rajby"],
  },

  "software-development": {
    slug: "software-development",
    name: "Software Design & Development",
    eyebrow: "Service · Software design & development",
    h1: "Custom software development for web, mobile and enterprise.",
    lede:
      "Seven years of shipping production software for retail, logistics, marketplaces, manufacturing and healthcare commerce. We design and build web apps, mobile apps, enterprise systems and the APIs behind them — AI-augmented where it helps, classical where it doesn't.",
    intro: [
      "Most of the software we build lives behind a login screen: the dispatch console a fleet runs on, the seller central a marketplace depends on, the shop-floor tablet a QA team uses three hundred times a day. It has to fit how the work actually happens.",
      "We start by watching that work, then design and ship in short sprints with your team in the loop. You get production-grade software with documentation, tests and a clean hand-off — or a long-term engineering partner, if that's what you need.",
    ],
    useCases: [
      {
        title: "Web applications",
        body: "Customer-facing platforms, portals and SaaS products — fast, accessible and built to be maintained.",
      },
      {
        title: "Mobile applications",
        body: "iOS and Android apps for riders, drivers, customers and field teams, including offline-capable tablets for the shop floor.",
      },
      {
        title: "Enterprise systems & dashboards",
        body: "Internal tools, ERP extensions, production tracking, QA workflows and the dashboards that run daily operations.",
      },
      {
        title: "Marketplaces & e-commerce",
        body: "Multi-vendor marketplaces, high-SKU commerce stores, B2B ordering portals, checkout, search and promotions engines.",
      },
      {
        title: "APIs & data infrastructure",
        body: "Integrations, data pipelines and the backend services that connect everything — and make AI automation possible later.",
      },
      {
        title: "AI-augmented features",
        body: "Search, recommendations, extraction and assistants added where they genuinely improve the product.",
      },
    ],
    included: [
      ["Discovery & product design", "Workflow research, information architecture and UI design grounded in how your users actually work."],
      ["Full-stack engineering", "Frontend, backend, mobile and infrastructure from one team — Node.js, React, React Native, Next.js, Django, Laravel, Vue and more."],
      ["Two-week sprints", "Weekly demos with real data, so you see progress and steer as we build."],
      ["Quality & performance", "Automated tests, code review, performance budgets and accessibility baked in."],
      ["Cloud & on-prem deployment", "AWS, Azure or your own servers — with CI/CD and monitoring set up properly."],
      ["Hand-off or long-term partnership", "Documentation and knowledge transfer to your team, or ongoing development as your extended engineering team."],
    ],
    faqs: [
      {
        q: "What industries do you build software for?",
        a: "We've shipped production software for logistics and mobility, retail and e-commerce, multi-vendor marketplaces, healthcare apparel commerce and manufacturing. Our process — watch the work first, then build — carries across industries.",
      },
      {
        q: "Which technologies do you work with?",
        a: "We pick the stack for the problem. Recent projects used Node.js, Next.js, React, React Native, Vue, Django, Laravel, Magento 2, PostgreSQL, Redis, Elasticsearch, Algolia, Stripe, Mapbox, Twilio and AWS, plus on-prem deployments where required.",
      },
      {
        q: "How do software projects with Sparktrum run?",
        a: "A short discovery phase to map the work and scope the first release, then two-week sprints with weekly demos. Your team is in the loop the entire time, and we ship to production incrementally rather than in one big launch.",
      },
      {
        q: "Can you take over or extend an existing codebase?",
        a: "Yes. We regularly extend and modernise existing systems — including ERP-adjacent internal tools and e-commerce platforms — rather than insisting on a rewrite.",
      },
      {
        q: "Do you work with clients outside Atlanta?",
        a: "Yes. Sparktrum is based in Georgia, United States, with a global team, and works with clients across North America, the Middle East and South Asia.",
      },
    ],
    related: ["farjazz", "pulseuniform", "syala"],
  },
};
