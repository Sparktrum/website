# Sparktrum website

Marketing site for [sparktrum.com](https://sparktrum.com). React + Vite, **pre-rendered to static HTML** at build time so
every page ships its full content, meta tags and structured data to search engines and link previews.

## Scripts

```bash
npm install
npm run dev       # local dev server (client-rendered, no meta tags)
npm run build     # production build → dist/ (static HTML per page + sitemap.xml)
npm run preview   # serve dist/ locally to check the real output
npm run assets    # regenerate favicons, icons, og-image.png; convert assets/work/* screenshots to WebP
```

## Everyday tasks

- **Write a blog post:** add `content/blog/<url-slug>.md` with frontmatter (`title`, `description`, `date: YYYY-MM-DD`,
  optional `updated`, `author`, `tags: a, b, c`). The build creates `/blog/<url-slug>/`, its share image, and adds it to
  the sitemap, RSS feed and `llms.txt`.
- **Enable analytics:** copy `.env.example` to `.env` (or set it in your host's build settings) with
  `GA4_MEASUREMENT_ID=G-XXXXXXX`. Without it, no analytics code is shipped. Contact-form sends fire a `generate_lead` event.
- **Contact form:** posts to `public/contact.php` (`formEndpoint` in `src/data/site.js`), which emails
  contact@sparktrum.com using the server's PHP `mail()`. Needs a PHP host (cPanel); it doesn't run under `npm run dev`.
- **Case-study screenshots:** put PNG/JPGs in `assets/work/`, run `npm run assets`, then add `images` to the case in
  `src/data/cases.js` (see the comment at the top of that file).

Deploy the `dist/` folder to any static host (Netlify, Vercel, Cloudflare Pages, S3, nginx…).
Pages are written as `/<path>/index.html`, and `dist/404.html` is the not-found page.

## How it fits together

| Path | Purpose |
|---|---|
| `src/routes.jsx` | **Every page**: URL, `<title>`, meta description, breadcrumbs, JSON-LD, sitemap priority. Add a route here and it's built, linked into `sitemap.xml`, and indexed. |
| `src/seo.js` | Renders `<head>` tags (canonical, Open Graph, Twitter, robots) and the JSON-LD `@graph` (Organization, WebSite, WebPage, BreadcrumbList, FAQPage, Service, SoftwareApplication, Article). |
| `src/data/` | Content: business details (`site.js`), services, products, case studies. Edit copy here. |
| `src/pages/` | Page templates (home, service, product, work index, case study, legal, 404). |
| `src/components/` | Sections and shared UI. `page-parts.jsx` holds the inner-page building blocks. |
| `scripts/prerender.mjs` | Renders each route to HTML, per-page share images (`/og/*.png`), `sitemap.xml`, `/blog/rss.xml`, `llms.txt`. |
| `scripts/og.mjs` | Share-image template. `scripts/markdown.mjs` compiles blog Markdown at build time. |
| `content/blog/` | Blog posts (Markdown). |
| `public/` | Copied as-is: `robots.txt`, favicons, `site.webmanifest`, `og-image.png`, `logo.png`. |

### Rules that keep pre-rendering working

- The first render must be identical on server and client (no `Math.random()`, `Date`, `window`, or locale-dependent
  formatting during render — do that in `useEffect`). Otherwise React logs a hydration mismatch.
- Inline CSS goes through `<style dangerouslySetInnerHTML={{ __html: css }} />`, not `<style>{css}</style>`
  (React escapes quotes in the latter during SSR, which breaks the CSS and hydration).
- Small orange text and links use `var(--accent-ink)` (WCAG AA contrast); keep `var(--accent)` for large headings and fills.
- Internal links use trailing slashes (`/work/vanwala/`) to match canonical URLs.
