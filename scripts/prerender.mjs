// Renders every route to static HTML, generates per-page share images, sitemap.xml and the blog RSS feed.
// Runs after `vite build` (client) and `vite build --ssr` (server) — see "build" in package.json.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { renderOgPng } from "./og.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const SITE_URL = "https://sparktrum.com";
const xml = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Preload the two fonts used above the fold (latin subset) so text renders in-brand on first paint.
const assetFiles = fs.readdirSync(path.join(dist, "assets"));
const preloads = [/^newsreader-latin-opsz-normal.*\.woff2$/, /^manrope-latin-wght-normal.*\.woff2$/]
  .map((re) => assetFiles.find((f) => re.test(f)))
  .filter(Boolean)
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`);

// Google Analytics 4 — only included when GA4_MEASUREMENT_ID is set (in .env or the host's build env).
const GA_ID = (process.env.GA4_MEASUREMENT_ID || "").trim();
if (GA_ID && !/^G-[A-Z0-9]+$/.test(GA_ID)) throw new Error(`GA4_MEASUREMENT_ID looks wrong: "${GA_ID}"`);
const analytics = GA_ID
  ? [
      `<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>`,
      `<script>
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag("js",new Date());gtag("config","${GA_ID}");
window.addEventListener("sparktrum:lead",function(e){gtag("event","generate_lead",{form:"contact",scope:e.detail&&e.detail.scope});});
</script>`,
    ]
  : [];
console.log(GA_ID ? `Analytics: GA4 ${GA_ID}` : "Analytics: off (set GA4_MEASUREMENT_ID to enable)");

const template = fs
  .readFileSync(path.join(dist, "index.html"), "utf-8")
  .replace("<!--app-preload-->", [...preloads, ...analytics].join("\n"));

const { render, ROUTES, NOT_FOUND_ROUTE, POSTS } = await import(
  pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href
);

// Per-page share image: /og/<path>.png, e.g. /work/vanwala/ → /og/work-vanwala.png
async function generateOg(route) {
  if (!route.og) return;
  const name = route.path === "/" ? "home" : route.path.replace(/^\/|\/$/g, "").replace(/\//g, "-");
  const rel = `/og/${name}.png`;
  fs.mkdirSync(path.join(dist, "og"), { recursive: true });
  fs.writeFileSync(path.join(dist, rel), await renderOgPng(route.og));
  route.ogImage = rel;
}

function writePage(route, outFile) {
  const { html, head } = render(route);
  const page = template
    .replace("<!--app-head-->", head)
    .replace('<div id="root">', `<div id="root" data-route="${route.path}">`)
    .replace("<!--app-html-->", html);
  if (page.includes("<!--app-head-->") || page.includes("<!--app-html-->")) {
    throw new Error(`Template placeholders not replaced for ${route.path}`);
  }
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, page);
  console.log(`  ${route.path.padEnd(52)} → ${path.relative(root, outFile)}${route.ogImage ? `  [${route.ogImage}]` : ""}`);
}

console.log("Prerendering:");
for (const route of ROUTES) {
  await generateOg(route);
  writePage(route, path.join(dist, route.path, "index.html"));
}
writePage(NOT_FOUND_ROUTE, path.join(dist, "404.html"));

// sitemap.xml — every indexable route
const today = new Date().toISOString().slice(0, 10);
const urls = ROUTES.filter((r) => !r.noindex)
  .map(
    (r) => `  <url>
    <loc>${SITE_URL}${r.path}</loc>
    <lastmod>${r.lastmod || today}</lastmod>
    <changefreq>${r.changefreq || "monthly"}</changefreq>
    <priority>${(r.priority ?? 0.5).toFixed(1)}</priority>
  </url>`
  )
  .join("\n");
fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
);
console.log(`sitemap.xml: ${ROUTES.length} URLs`);

// /blog/rss.xml
const rfc822 = (iso) => new Date(`${iso}T12:00:00Z`).toUTCString();
const items = POSTS.map(
  (p) => `    <item>
      <title>${xml(p.title)}</title>
      <link>${SITE_URL}${p.path}</link>
      <guid isPermaLink="true">${SITE_URL}${p.path}</guid>
      <pubDate>${rfc822(p.date)}</pubDate>
      <description>${xml(p.description)}</description>
${p.tags.map((t) => `      <category>${xml(t)}</category>`).join("\n")}
    </item>`
).join("\n");
fs.mkdirSync(path.join(dist, "blog"), { recursive: true });
fs.writeFileSync(
  path.join(dist, "blog", "rss.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Sparktrum Insights</title>
    <link>${SITE_URL}/blog/</link>
    <atom:link href="${SITE_URL}/blog/rss.xml" rel="self" type="application/rss+xml" />
    <description>Practical guides on AI automation, AI agents and building software.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`
);
console.log(`blog/rss.xml: ${POSTS.length} posts`);

// /llms.txt — plain-Markdown site map for AI assistants and AI search (https://llmstxt.org)
const section = (title, filter) => {
  const rs = ROUTES.filter(filter);
  return rs.length ? `## ${title}\n\n${rs.map((r) => `- [${r.title.replace(/ \| Sparktrum.*$/, "")}](${SITE_URL}${r.path}): ${r.description}`).join("\n")}\n` : "";
};
fs.writeFileSync(
  path.join(dist, "llms.txt"),
  `# Sparktrum

> Sparktrum is an AI automation agency and software studio based in Atlanta, Georgia, with a global team (est. 2019). It designs and builds AI agents that automate repetitive operational work — customer service, invoice processing, lead qualification, data entry — and custom web, mobile and enterprise software. Contact: contact@sparktrum.com, +1 415 906 3809.

${section("Services", (r) => r.path.startsWith("/services/"))}
${section("Products", (r) => r.path.startsWith("/products/"))}
${section("Case studies", (r) => r.path.startsWith("/work/"))}
${section("Articles", (r) => r.path.startsWith("/blog/") && r.path !== "/blog/")}
${section("Company", (r) => ["/", "/about/", "/blog/"].includes(r.path))}
## Optional

${section("Legal", (r) => ["/privacy/", "/terms/"].includes(r.path)).replace(/^## Legal\n\n/, "")}`
);
console.log("llms.txt: written");
