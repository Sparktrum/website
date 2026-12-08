// Case studies — used by the home Work section, /work/ and /work/<slug>/
//
// Screenshots (optional): drop PNG/JPGs into assets/work/, run `npm run assets` (converts them to
// WebP in public/work/), then add to a case, e.g.
//   images: [{ src: "/work/vanwala-dispatch.webp", alt: "VanWala dispatch console showing live routes",
//              width: 1600, height: 1000, caption: "Dispatch console" }],

export const CASES = [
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
