// Build-time Markdown → HTML for blog posts (keeps the Markdown parser out of the browser bundle).
// Used by the Vite plugin in vite.config.js: importing a .md file yields { meta, html, words }.

import { marked } from "marked";

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function parseFrontmatter(raw, file = "post") {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) throw new Error(`${file} is missing its --- frontmatter --- block`);
  const meta = {};
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, "");
  }
  return { meta, body: m[2] };
}

export function compileMarkdown(raw, file) {
  const { meta, body } = parseFrontmatter(raw, file);
  for (const k of ["title", "description", "date"]) {
    if (!meta[k]) throw new Error(`${file} is missing "${k}" in its frontmatter`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date)) throw new Error(`${file}: date must be YYYY-MM-DD`);

  // Give every heading an id so sections can be linked to directly.
  const renderer = new marked.Renderer();
  renderer.heading = function ({ tokens, depth }) {
    const text = this.parser.parseInline(tokens);
    return `<h${depth} id="${slugify(text.replace(/<[^>]+>/g, ""))}">${text}</h${depth}>\n`;
  };

  return {
    meta,
    words: body.split(/\s+/).filter(Boolean).length,
    html: marked.parse(body, { renderer, gfm: true }),
  };
}

export function markdownPlugin() {
  return {
    name: "sparktrum-markdown",
    transform(code, id) {
      if (!id.endsWith(".md")) return null;
      return { code: `export default ${JSON.stringify(compileMarkdown(code, id))};`, map: null };
    },
  };
}
