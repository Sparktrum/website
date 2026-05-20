// Work — interactive case study viewer

const CASES = [
  {
    slug: "vanwala",
    client: "VanWala",
    sector: "Logistics · Mobility",
    year: "2022",
    title: "A commute system for an entire city.",
    summary:
      "A multi-tenant commute platform connecting riders, drivers, vehicle owners, and admins — replacing pen-and-paper rosters with live tracking, predictable fares, and route automation.",
    features: [
      "Realtime driver + vehicle tracking with deviation alerts",
      "Auto-generated routes from address clusters",
      "Subscription billing for monthly commuters",
      "Owner dashboard: utilization, fuel, payouts",
      "Admin console for fleets across multiple cities",
    ],
    stack: ["Node.js", "PostgreSQL", "React Native", "Mapbox", "Twilio"],
    outcome: "Replaced 9 spreadsheets and 3 group chats per operator.",
  },
  {
    slug: "syala",
    client: "Syala Collections",
    sector: "Retail · E-commerce",
    year: "2021",
    title: "Retailer ↔ customer, with the associate still in the loop.",
    summary:
      "An e-commerce platform that doesn't pretend the human salesperson doesn't exist — keeps live expert chat between customers and store associates, with full inventory awareness.",
    features: [
      "Associate-routed live conversations",
      "Style boards generated per-customer",
      "Customizable product configurator",
      "Order history visible to both sides",
      "Mobile-first checkout flow",
    ],
    stack: ["Next.js", "Stripe", "Algolia", "Postgres"],
    outcome: "Average order value lifted 28% on associate-assisted carts.",
  },
  {
    slug: "farjazz",
    client: "Farjazz Marketplace",
    sector: "Marketplace · B2B/B2C",
    year: "2021",
    title: "A multi-vendor marketplace, top to bottom.",
    summary:
      "A complete marketplace with diverse vendor onboarding, an efficient seller central, and a single buyer experience across every category.",
    features: [
      "Seller central with payouts, returns, analytics",
      "Buyer-side personalization across categories",
      "Dispute resolution workflow",
      "Multi-warehouse inventory",
      "Promo & coupon engine",
    ],
    stack: ["Laravel", "Vue", "Redis", "Elasticsearch"],
    outcome: "Onboarded 240+ sellers in the first quarter live.",
  },
  {
    slug: "pulseuniform",
    client: "Pulseuniform",
    sector: "Healthcare apparel · Commerce",
    year: "2020",
    title: "A commerce store built for scale, not theme tinkering.",
    summary:
      "A scrubs and medical apparel store rebuilt around faceted search, fast PDPs, and an inventory model that handles thousands of SKUs without choking the homepage.",
    features: [
      "Faceted search across 12k+ SKUs",
      "Variant matrix: size × color × fit",
      "B2B bulk-order portal for hospitals",
      "Saved carts and reorder flow",
      "Embroidery customization queue",
    ],
    stack: ["Magento 2", "Elasticsearch", "AWS"],
    outcome: "Search-to-cart conversion lifted ~2.1×.",
  },
  {
    slug: "rajby",
    client: "Rajby",
    sector: "Manufacturing · ERP",
    year: "2020",
    title: "Internal tools that finally fit how the floor actually works.",
    summary:
      "A suite of internal applications for one of the region's largest denim manufacturers — production tracking, QA workflows, and shipment readiness dashboards that match real floor reality.",
    features: [
      "Production lot tracking across stations",
      "QA workflow with photo capture",
      "Shipment readiness dashboard",
      "Role-based access for 600+ users",
      "Offline-capable shop-floor tablets",
    ],
    stack: ["Django", "PostgreSQL", "Vue", "On-prem"],
    outcome: "Daily standups reduced from 45 to 12 minutes.",
  },
];

function Work() {
  const [open, setOpen] = React.useState("vanwala");

  return (
    <section id="work" style={{ borderTop: "1px solid var(--border)" }}>
      <div className="wrap">
        <div className="section-head">
          <div className="meta">
            <div className="eyebrow label-dot">Selected work</div>
            <div className="mono" style={{ fontSize: 11.5, color: "var(--ink-3)" }}>
              05 / case studies
            </div>
          </div>
          <h2>
            We build for <span className="serif-italic">features</span>, not for the showreel.
          </h2>
        </div>

        <p
          style={{
            maxWidth: "60ch",
            color: "var(--ink-2)",
            fontSize: 16,
            marginBottom: 48,
          }}
        >
          Most of our work lives behind login screens. What follows is what we actually
          built and why it mattered — click a row to expand.
        </p>

        <div
          style={{
            border: "1px solid var(--border)",
            borderRadius: 22,
            overflow: "hidden",
            background: "var(--bg)",
            marginBottom: 96,
          }}
        >
          {CASES.map((c, i) => (
            <CaseRow
              key={c.slug}
              c={c}
              open={open === c.slug}
              onToggle={() => setOpen(open === c.slug ? null : c.slug)}
              isLast={i === CASES.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseRow({ c, open, onToggle, isLast }) {
  return (
    <div style={{ borderBottom: isLast ? "none" : "1px solid var(--border)" }}>
      <button
        onClick={onToggle}
        aria-expanded={open}
        style={{
          all: "unset",
          width: "100%",
          padding: "26px 28px",
          display: "grid",
          gridTemplateColumns: "64px 1fr 200px 140px 40px",
          gap: 20,
          alignItems: "center",
          cursor: "pointer",
          background: open ? "var(--bg-2)" : "transparent",
          transition: "background .25s ease",
        }}
        className="case-row"
      >
        <span className="mono" style={{ fontSize: 12, color: "var(--ink-3)" }}>
          /{String(CASES.indexOf(c) + 1).padStart(2, "0")}
        </span>
        <span className="display" style={{ fontSize: 28, lineHeight: 1.05 }}>
          {c.client}
        </span>
        <span className="mono" style={{ fontSize: 11.5, color: "var(--ink-3)", letterSpacing: ".08em", textTransform: "uppercase" }}>
          {c.sector}
        </span>
        <span className="mono" style={{ fontSize: 11.5, color: "var(--ink-3)" }}>
          {c.year}
        </span>
        <span
          style={{
            width: 32, height: 32,
            borderRadius: 99,
            border: "1px solid var(--border-2)",
            display: "grid", placeItems: "center",
            transition: "transform .3s ease, background .25s ease, color .25s ease",
            transform: open ? "rotate(45deg)" : "rotate(0)",
            background: open ? "var(--ink)" : "transparent",
            color: open ? "var(--bg)" : "var(--ink)",
            justifySelf: "end",
          }}
        >
          +
        </span>
      </button>

      <div
        style={{
          maxHeight: open ? 800 : 0,
          overflow: "hidden",
          transition: "max-height .55s cubic-bezier(.2,.7,.2,1)",
        }}
      >
        <div
          style={{
            padding: "8px 28px 36px",
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: 32,
          }}
          className="case-detail"
        >
          <div>
            <h3 className="display" style={{ fontSize: 36, lineHeight: 1.05, margin: 0, marginBottom: 18, maxWidth: "20ch" }}>
              {c.title}
            </h3>
            <p style={{ color: "var(--ink-2)", fontSize: 15.5, lineHeight: 1.55, margin: 0, marginBottom: 22, maxWidth: "55ch" }}>
              {c.summary}
            </p>

            <div className="mono" style={{ fontSize: 11, color: "var(--ink-3)", textTransform: "uppercase", letterSpacing: ".1em", marginBottom: 10 }}>
              ↳ outcome
            </div>
            <p style={{ fontFamily: "var(--font-display)", fontSize: 22, fontStyle: "italic", color: "var(--accent)", margin: 0, maxWidth: "40ch" }}>
              {c.outcome}
            </p>
          </div>

          <div>
            <div className="mono" style={{ fontSize: 11, color: "var(--ink-3)", textTransform: "uppercase", letterSpacing: ".1em", marginBottom: 14 }}>
              What we built
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, marginBottom: 28 }}>
              {c.features.map((f, i) => (
                <li
                  key={i}
                  style={{
                    fontSize: 14.5,
                    padding: "10px 0",
                    borderTop: "1px solid var(--border)",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 14,
                  }}
                >
                  <span className="mono" style={{ fontSize: 11, color: "var(--ink-3)", paddingTop: 2, minWidth: 24 }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <div className="mono" style={{ fontSize: 11, color: "var(--ink-3)", textTransform: "uppercase", letterSpacing: ".1em", marginBottom: 10 }}>
              Stack
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {c.stack.map((s) => (
                <span
                  key={s}
                  className="mono"
                  style={{
                    fontSize: 11.5,
                    padding: "5px 10px",
                    borderRadius: 99,
                    border: "1px solid var(--border-2)",
                    color: "var(--ink-2)",
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .case-row:hover { background: var(--bg-2); }
        @media (max-width: 780px) {
          .case-row { grid-template-columns: 40px 1fr 40px !important; }
          .case-row > :nth-child(3), .case-row > :nth-child(4) { display: none; }
        }
        @media (min-width: 900px) {
          .case-detail { grid-template-columns: 1.1fr 0.9fr !important; gap: 60px !important; padding: 8px 80px 44px 92px !important; }
        }
      `}</style>
    </div>
  );
}

Object.assign(window, { Work });
