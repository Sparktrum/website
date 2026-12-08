// Every page on the site. The prerender script writes one static HTML file per route,
// and builds sitemap.xml from this list — add a route here and it's indexed automatically.

import React from "react";
import { SITE, absUrl } from "./data/site.js";
import { SERVICE_PAGES } from "./data/services.js";
import { PRODUCT_PAGES } from "./data/products.js";
import { CASES } from "./data/cases.js";
import { POSTS } from "./data/posts.js";
import { ORG_ID, webPageLd, faqLd } from "./seo.js";

import Home, { HOME_FAQS } from "./pages/Home.jsx";
import ServicePage from "./pages/ServicePage.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import WorkIndex from "./pages/WorkIndex.jsx";
import CaseStudyPage from "./pages/CaseStudyPage.jsx";
import LegalPage from "./pages/LegalPage.jsx";
import NotFound from "./pages/NotFound.jsx";
import About from "./pages/About.jsx";
import { BlogIndex, BlogPost } from "./pages/Blog.jsx";

const HOME = { name: "Home", path: "/" };

const truncate = (s, n = 158) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n - 1)) + "…");

const serviceRoute = (slug, title, description) => {
  const s = SERVICE_PAGES[slug];
  const path = `/services/${slug}/`;
  return {
    path,
    title,
    description,
    breadcrumbs: [HOME, { name: "Services", path: "/#services" }, { name: s.name, path }],
    og: { eyebrow: "Service", heading: s.h1 },
    priority: 0.9,
    changefreq: "monthly",
    render: (r) => <ServicePage slug={slug} breadcrumbs={r.breadcrumbs} />,
    jsonLd: (r) => [
      webPageLd(r),
      {
        "@type": "Service",
        "@id": absUrl(path) + "#service",
        name: s.name,
        serviceType: s.name,
        description: s.lede,
        url: absUrl(path),
        provider: { "@id": ORG_ID },
        areaServed: "Worldwide",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: s.name,
          itemListElement: s.useCases.map((u) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: u.title, description: u.body },
          })),
        },
      },
      faqLd(r, s.faqs),
    ],
  };
};

const productRoute = (slug, title, description) => {
  const p = PRODUCT_PAGES[slug];
  const path = `/products/${slug}/`;
  return {
    path,
    title,
    description,
    breadcrumbs: [HOME, { name: "Products", path: "/#products" }, { name: p.name, path }],
    og: { eyebrow: `Product · ${p.status}`, heading: p.h1 },
    priority: 0.8,
    changefreq: "monthly",
    render: (r) => <ProductPage slug={slug} breadcrumbs={r.breadcrumbs} />,
    jsonLd: (r) => [
      webPageLd(r),
      {
        "@type": "SoftwareApplication",
        "@id": absUrl(path) + "#software",
        name: p.name,
        description: p.lede,
        url: absUrl(path),
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        featureList: p.features.map(([, t]) => t),
        creator: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
      },
      faqLd(r, p.faqs),
    ],
  };
};

export const ROUTES = [
  {
    path: "/",
    title: "Sparktrum | AI Automation Agency & Software Studio, Atlanta",
    ogTitle: "Sparktrum — Automate the work that drains your team",
    description:
      "Sparktrum designs and builds AI agents that automate customer service, invoicing, lead qualification and data entry — plus custom web, mobile and enterprise software.",
    priority: 1.0,
    changefreq: "weekly",
    render: () => <Home />,
    jsonLd: (r) => [webPageLd(r), faqLd(r, HOME_FAQS)],
  },

  serviceRoute(
    "ai-automation",
    "AI Process Automation Services & AI Agents | Sparktrum",
    "AI agents that take repetitive work off your team — customer inquiries, invoice processing, lead qualification, data entry — connected to your systems, with human escalation."
  ),
  serviceRoute(
    "software-development",
    "Custom Software Development Services | Sparktrum",
    "Custom web apps, mobile apps, enterprise systems, marketplaces and e-commerce built by Sparktrum — seven years of production software for retail, logistics and manufacturing."
  ),

  productRoute(
    "agentic-dialog",
    "Agentic Dialog: AI Customer Service Agent | Sparktrum",
    "An omnichannel AI customer service agent for chat, voice, WhatsApp, SMS and email — connected to your live data so it resolves requests instead of triaging tickets."
  ),
  productRoute(
    "finsight",
    "FinSight: AI Financial Intelligence for SMBs | Sparktrum",
    "FinSight is the always-on CFO for SMBs: cash position and runway, anomaly detection, self-updating forecasts and plain-English answers. Now recruiting design partners."
  ),

  {
    path: "/work/",
    title: "Case Studies: Software & AI Automation | Sparktrum",
    description:
      "Case studies from Sparktrum: a city-wide commute platform, a multi-vendor marketplace, a 12k-SKU commerce store, retail e-commerce and manufacturing internal tools.",
    breadcrumbs: [HOME, { name: "Case studies", path: "/work/" }],
    og: { eyebrow: "Selected work", heading: "Case studies: software and automation we've shipped." },
    priority: 0.8,
    changefreq: "monthly",
    render: (r) => <WorkIndex breadcrumbs={r.breadcrumbs} />,
    jsonLd: (r) => [
      webPageLd(r, "CollectionPage"),
      {
        "@type": "ItemList",
        "@id": absUrl("/work/") + "#list",
        itemListElement: CASES.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: absUrl(`/work/${c.slug}/`),
          name: `${c.client} — ${c.title}`,
        })),
      },
    ],
  },

  ...CASES.map((c) => {
    const path = `/work/${c.slug}/`;
    return {
      path,
      title: `${c.client} Case Study — ${c.sector.split(" · ")[0]} | Sparktrum`,
      description: truncate(`${c.client}: ${c.summary}`),
      ogType: "article",
      og: { eyebrow: `Case study · ${c.sector}`, heading: `${c.client}: ${c.title}` },
      breadcrumbs: [HOME, { name: "Case studies", path: "/work/" }, { name: c.client, path }],
      priority: 0.7,
      changefreq: "yearly",
      render: (r) => <CaseStudyPage slug={c.slug} breadcrumbs={r.breadcrumbs} />,
      jsonLd: (r) => [
        webPageLd(r),
        {
          "@type": "Article",
          "@id": absUrl(path) + "#article",
          headline: `${c.client}: ${c.title}`,
          description: c.summary,
          image: absUrl(r.ogImage || SITE.ogImage),
          author: { "@id": ORG_ID },
          publisher: { "@id": ORG_ID },
          mainEntityOfPage: { "@id": absUrl(path) + "#webpage" },
          about: { "@type": "Organization", name: c.client },
          keywords: [c.sector, ...c.stack].join(", "),
          inLanguage: "en-US",
        },
      ],
    };
  }),

  {
    path: "/about/",
    title: "About Sparktrum — AI Automation & Software Studio",
    description:
      "Sparktrum is an AI automation and software studio in Atlanta, Georgia with a global team. Founded in 2019, we build AI agents and custom software that take busywork off your team.",
    breadcrumbs: [HOME, { name: "About", path: "/about/" }],
    og: { eyebrow: "About Sparktrum", heading: "We build the systems that take busywork off your team." },
    priority: 0.6,
    changefreq: "monthly",
    render: (r) => <About breadcrumbs={r.breadcrumbs} />,
    jsonLd: (r) => [webPageLd(r, "AboutPage")],
  },

  {
    path: "/blog/",
    title: "Insights: AI Automation, Agents & Software | Sparktrum Blog",
    description:
      "Practical guides on AI automation and AI agents: where to start, how agents differ from chatbots, automating invoices and customer service, and shipping agents safely.",
    breadcrumbs: [HOME, { name: "Insights", path: "/blog/" }],
    og: { eyebrow: "Insights", heading: "Notes on AI automation, agents and building software." },
    priority: 0.7,
    changefreq: "weekly",
    lastmod: POSTS[0]?.updated,
    render: (r) => <BlogIndex breadcrumbs={r.breadcrumbs} />,
    jsonLd: (r) => [
      webPageLd(r, "CollectionPage"),
      {
        "@type": "Blog",
        "@id": absUrl("/blog/") + "#blog",
        name: "Sparktrum Insights",
        url: absUrl("/blog/"),
        publisher: { "@id": ORG_ID },
        blogPost: POSTS.map((p) => ({ "@id": absUrl(p.path) + "#article" })),
      },
    ],
  },

  ...POSTS.map((post) => ({
    path: post.path,
    title: `${post.title} | Sparktrum`.length <= 70 ? `${post.title} | Sparktrum` : post.title,
    description: truncate(post.description),
    ogType: "article",
    og: { eyebrow: `Insights · ${post.readingMinutes} min read`, heading: post.title },
    breadcrumbs: [HOME, { name: "Insights", path: "/blog/" }, { name: post.title, path: post.path }],
    priority: 0.7,
    changefreq: "monthly",
    lastmod: post.updated,
    article: { published: post.date, modified: post.updated, tags: post.tags },
    render: (r) => <BlogPost slug={post.slug} breadcrumbs={r.breadcrumbs} />,
    jsonLd: (r) => [
      webPageLd(r),
      {
        "@type": "BlogPosting",
        "@id": absUrl(post.path) + "#article",
        headline: post.title,
        description: post.description,
        image: absUrl(r.ogImage || SITE.ogImage),
        datePublished: post.date,
        dateModified: post.updated,
        author: { "@type": "Organization", name: post.author, url: absUrl("/about/") },
        publisher: { "@id": ORG_ID },
        mainEntityOfPage: { "@id": absUrl(post.path) + "#webpage" },
        isPartOf: { "@id": absUrl("/blog/") + "#blog" },
        keywords: post.tags.join(", "),
        wordCount: post.words,
        inLanguage: "en-US",
      },
    ],
  })),

  {
    path: "/privacy/",
    title: "Privacy Policy | Sparktrum",
    description: "How Sparktrum collects, uses and protects information when you visit sparktrum.com or contact us.",
    breadcrumbs: [HOME, { name: "Privacy policy", path: "/privacy/" }],
    priority: 0.2,
    changefreq: "yearly",
    render: (r) => <LegalPage kind="privacy" breadcrumbs={r.breadcrumbs} />,
  },
  {
    path: "/terms/",
    title: "Terms of Use | Sparktrum",
    description: "The terms that govern your use of sparktrum.com and Sparktrum's product demos.",
    breadcrumbs: [HOME, { name: "Terms of use", path: "/terms/" }],
    priority: 0.2,
    changefreq: "yearly",
    render: (r) => <LegalPage kind="terms" breadcrumbs={r.breadcrumbs} />,
  },
];

// Written to dist/404.html; never listed in the sitemap.
export const NOT_FOUND_ROUTE = {
  path: "/404/",
  title: "Page not found | Sparktrum",
  description: "The page you're looking for doesn't exist or has moved.",
  noindex: true,
  render: () => <NotFound />,
};

const normalize = (p) => {
  let path = p.split(/[?#]/)[0] || "/";
  if (path.endsWith("/index.html")) path = path.slice(0, -"index.html".length);
  if (!path.endsWith("/")) path += "/";
  return path;
};

export function matchRoute(pathname) {
  const path = normalize(pathname);
  return ROUTES.find((r) => r.path === path) || NOT_FOUND_ROUTE;
}
