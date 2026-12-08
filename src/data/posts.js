// Blog posts: every Markdown file in /content/blog becomes /blog/<file-name>/.
// Frontmatter fields: title, description, date (YYYY-MM-DD), updated (optional), author, tags (comma-separated).
// Markdown is compiled to HTML at build time by the plugin in scripts/markdown.mjs.

const files = import.meta.glob("../../content/blog/*.md", { import: "default", eager: true });

export const POSTS = Object.entries(files)
  .map(([file, { meta, html, words }]) => {
    const slug = file.split("/").pop().replace(/\.md$/, "");
    return {
      slug,
      path: `/blog/${slug}/`,
      title: meta.title,
      description: meta.description,
      date: meta.date,
      updated: meta.updated || meta.date,
      author: meta.author || "Sparktrum Team",
      tags: (meta.tags || "").split(",").map((t) => t.trim()).filter(Boolean),
      words,
      readingMinutes: Math.max(1, Math.round(words / 230)),
      html,
    };
  })
  .sort((a, b) => (a.date < b.date ? 1 : -1));

export const formatDate = (iso) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
