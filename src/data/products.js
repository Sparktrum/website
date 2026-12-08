// Long-form product page content.

export const PRODUCT_PAGES = {
  "agentic-dialog": {
    slug: "agentic-dialog",
    name: "Agentic Dialog",
    status: "Prototyping · pilots open",
    eyebrow: "Product · AI customer service",
    h1: "Agentic Dialog: an AI customer service agent for every channel.",
    lede:
      "An omnichannel AI agent that holds context across chat, voice, WhatsApp, SMS and email — wired into your databases so it actually resolves customer requests instead of triaging tickets.",
    features: [
      ["channels", "Chat · Voice · WhatsApp · SMS · Email", "One agent, one memory of the customer, across every channel they use."],
      ["knowledge", "Real-time database connection", "Answers come from your live order, inventory and CRM data — not a stale FAQ."],
      ["actions", "Takes real actions", "Reroutes shipments, updates orders and books appointments through your APIs, with confirmation steps."],
      ["language", "Multi-language out of the box", "Customers write in their language; the agent replies in kind."],
      ["handoff", "Human handoff with full context", "When a case needs a person, the agent passes the whole conversation and what it already tried."],
      ["logic", "Custom business logic per tenant", "Your policies, tone and escalation rules, enforced on every conversation."],
    ],
    howItWorks: [
      ["Route", "Every incoming message is classified by intent and urgency, and pulls the customer's history from memory."],
      ["Retrieve", "The agent looks up live data — CRM, orders, shipping, knowledge base — before it answers."],
      ["Act", "It calls the tools it's allowed to use, asking the customer to confirm anything consequential."],
      ["Respond or hand off", "It replies in the customer's channel, or escalates to your team with full context attached."],
    ],
    faqs: [
      {
        q: "What channels does Agentic Dialog support?",
        a: "Web chat, voice, WhatsApp, SMS and email — with a single shared memory of the customer across all of them.",
      },
      {
        q: "How is it different from a customer service chatbot?",
        a: "Chatbots deflect and triage. Agentic Dialog is connected to your live systems, so it can look up an order, take an action like a reroute, and close the request — handing off to a person with full context only when it should.",
      },
      {
        q: "Can I try it?",
        a: "Yes. There's a live demo you can open in your browser, and we're running pilots with a small number of teams. Get in touch to pilot it with your own data.",
      },
      {
        q: "Does it replace my support team?",
        a: "It answers the repetitive requests first time, so your team can focus on the cases that need judgment. Human handoff is a core feature, not an afterthought.",
      },
    ],
  },

  finsight: {
    slug: "finsight",
    name: "FinSight",
    status: "Ideation · design partners wanted",
    eyebrow: "Product · Financial intelligence",
    h1: "FinSight: autonomous financial intelligence for small businesses.",
    lede:
      "The always-on CFO for SMBs. FinSight reads your books, your bank feed and your invoices, and surfaces the moves that matter — in plain English. We're building it now, with design partners.",
    features: [
      ["cash", "Cash position & runway", "Daily, automatic — always know where you stand and how long it lasts."],
      ["anomalies", "Anomaly detection", "Unusual spend, late payers and duplicate charges flagged before they hurt."],
      ["forecasts", "Self-updating forecasts", "P&L, cash flow and accounts receivable forecasts that update as your data does."],
      ["answers", "Plain-English answers", "Ask questions about your finances and get answers — don't write queries."],
    ],
    howItWorks: [
      ["Connect", "Link your accounting system, bank feeds and invoicing tools."],
      ["Understand", "FinSight models your cash, obligations and patterns continuously."],
      ["Alert", "It surfaces risks and opportunities as they appear, not at month-end."],
      ["Answer", "Ask anything about your numbers and get a clear, sourced answer."],
    ],
    faqs: [
      {
        q: "Is FinSight available today?",
        a: "Not yet — FinSight is in the ideation phase. We're working with a small group of design partners to shape it around real SMB finance workflows.",
      },
      {
        q: "Who is FinSight for?",
        a: "Small and mid-sized businesses that don't have a full-time CFO or finance team, but need to understand cash, runway and risk continuously.",
      },
      {
        q: "How do I become a design partner?",
        a: "Send us a note through the contact form and choose “FinSight (design partner)”. We'll set up a conversation about your finance stack and what you'd want FinSight to do.",
      },
    ],
  },
};
