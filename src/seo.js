// <head> tags and JSON-LD structured data, rendered at build time by scripts/prerender.mjs.

import { SITE, absUrl } from "./data/site.js";

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// JSON inside <script> must not be able to close the tag.
const jsonForScript = (obj) => JSON.stringify(obj).replace(/</g, "\\u003c");

export const ORG_ID = absUrl("/#organization");
export const WEBSITE_ID = absUrl("/#website");

export function organizationLd() {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: SITE.name,
    url: absUrl("/"),
    logo: { "@type": "ImageObject", url: absUrl(SITE.logo), width: SITE.logoWidth, height: SITE.logoHeight },
    image: absUrl(SITE.ogImage),
    description:
      "Sparktrum is an AI automation and software studio that designs and builds agentic systems and custom software to take repetitive work off your team.",
    email: SITE.email,
    telephone: SITE.phoneE164,
    foundingDate: SITE.foundingYear,
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.locality,
      addressRegion: SITE.region,
      addressCountry: SITE.country,
    },
    areaServed: "Worldwide",
    knowsAbout: [
      "AI process automation",
      "AI agents",
      "Agentic workflows",
      "Customer service automation",
      "Custom software development",
      "Web application development",
      "Mobile application development",
      "E-commerce and marketplace development",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: SITE.email,
      telephone: SITE.phoneE164,
      availableLanguage: ["English"],
    },
    sameAs: SITE.socials.map((s) => s.href),
  };
}

export function websiteLd() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: absUrl("/"),
    name: SITE.name,
    publisher: { "@id": ORG_ID },
    inLanguage: "en-US",
  };
}

export function webPageLd(route, type = "WebPage") {
  return {
    "@type": type,
    "@id": absUrl(route.path) + "#webpage",
    url: absUrl(route.path),
    name: route.title,
    description: route.description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en-US",
    ...(route.breadcrumbs ? { breadcrumb: { "@id": absUrl(route.path) + "#breadcrumb" } } : {}),
  };
}

export function breadcrumbLd(route) {
  return {
    "@type": "BreadcrumbList",
    "@id": absUrl(route.path) + "#breadcrumb",
    itemListElement: route.breadcrumbs.map((b, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: b.name,
      item: absUrl(b.path),
    })),
  };
}

export function faqLd(route, faqs) {
  return {
    "@type": "FAQPage",
    "@id": absUrl(route.path) + "#faq",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function renderHead(route) {
  const url = absUrl(route.path);
  const image = absUrl(route.ogImage || SITE.ogImage);
  const pageLd = route.noindex ? [] : route.jsonLd ? route.jsonLd(route) : [webPageLd(route)];
  const graph = [organizationLd(), websiteLd(), ...pageLd];
  if (route.breadcrumbs) graph.push(breadcrumbLd(route));

  const tags = [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    route.noindex
      ? `<meta name="robots" content="noindex, follow" />`
      : `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`,
    route.noindex ? "" : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:site_name" content="${esc(SITE.name)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:type" content="${route.ogType || "website"}" />`,
    `<meta property="og:title" content="${esc(route.ogTitle || route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    route.noindex ? "" : `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(route.og?.heading || route.ogTitle || route.title)}" />`,
    ...(route.article
      ? [
          `<meta property="article:published_time" content="${route.article.published}" />`,
          `<meta property="article:modified_time" content="${route.article.modified}" />`,
          `<meta property="article:author" content="${esc(SITE.name)}" />`,
          ...route.article.tags.map((t) => `<meta property="article:tag" content="${esc(t)}" />`),
        ]
      : []),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:site" content="${SITE.twitter}" />`,
    `<meta name="twitter:title" content="${esc(route.ogTitle || route.title)}" />`,
    `<meta name="twitter:description" content="${esc(route.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    route.path.startsWith("/blog/")
      ? `<link rel="alternate" type="application/rss+xml" title="Sparktrum Insights" href="${absUrl("/blog/rss.xml")}" />`
      : "",
    `<script type="application/ld+json">${jsonForScript({ "@context": "https://schema.org", "@graph": graph })}</script>`,
  ];
  return tags.filter(Boolean).join("\n");
}
