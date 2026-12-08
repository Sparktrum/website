import React from "react";
import { POSTS, formatDate } from "../data/posts.js";
import { Layout, PageHeader, Band, CtaBand } from "../components/page-parts.jsx";

function PostMeta({ post }) {
  return (
    <div className="mono" style={{ fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--ink-3)", display: "flex", gap: 12, flexWrap: "wrap" }}>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span aria-hidden>·</span>
      <span>{post.readingMinutes} min read</span>
      {post.tags[0] && (
        <>
          <span aria-hidden>·</span>
          <span>{post.tags[0]}</span>
        </>
      )}
    </div>
  );
}

export function BlogIndex({ breadcrumbs }) {
  return (
    <Layout>
      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow="Insights"
        title="Notes on AI automation, agents and building software."
        lede="Practical guides from the work we do: where to start with AI automation, how agents differ from chatbots, and how to put them into production safely."
      >
        <p style={{ marginTop: 20 }}>
          <a href="/blog/rss.xml" className="text-link" style={{ fontSize: 14 }}>Subscribe via RSS</a>
        </p>
      </PageHeader>
      <Band tone="alt">
        <div className="post-list" style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16 }}>
          {POSTS.map((p) => (
            <article key={p.slug} className="card post-card" style={{ padding: "30px 28px", display: "flex", flexDirection: "column", gap: 14, transition: "border-color .2s ease" }}>
              <PostMeta post={p} />
              <h2 className="display" style={{ margin: 0, fontSize: "clamp(26px, 2.6vw, 34px)", lineHeight: 1.08 }}>
                <a href={p.path}>{p.title}</a>
              </h2>
              <p style={{ margin: 0, color: "var(--ink-2)", fontSize: 15.5, lineHeight: 1.6 }}>{p.description}</p>
              <a href={p.path} aria-label={`Read: ${p.title}`} style={{ marginTop: "auto", color: "var(--accent-ink)", fontSize: 14, fontWeight: 500 }}>
                Read article <span aria-hidden>→</span>
              </a>
            </article>
          ))}
        </div>
        <style dangerouslySetInnerHTML={{ __html: `
          .post-card:hover { border-color: var(--accent); }
          .post-card h2 a:hover { color: var(--accent); }
          @media (min-width: 900px) { .post-list { grid-template-columns: repeat(2, 1fr) !important; } }
        ` }} />
      </Band>
      <CtaBand />
    </Layout>
  );
}

export function BlogPost({ slug, breadcrumbs }) {
  const i = POSTS.findIndex((p) => p.slug === slug);
  const post = POSTS[i];
  const more = POSTS.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <Layout>
      <article>
        <PageHeader breadcrumbs={breadcrumbs} eyebrow={null} title={post.title} lede={post.description}>
          <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 8 }}>
            <PostMeta post={post} />
            <div style={{ fontSize: 14, color: "var(--ink-2)" }}>
              By <a href="/about/" rel="author" className="text-link">{post.author}</a>
              {post.updated !== post.date && <> · Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time></>}
            </div>
          </div>
        </PageHeader>
        <section style={{ borderTop: "1px solid var(--border)" }}>
          <div className="wrap" style={{ paddingTop: 56, paddingBottom: 88 }}>
            <div className="prose post-body" dangerouslySetInnerHTML={{ __html: post.html }} />
            {post.tags.length > 0 && (
              <ul aria-label="Topics" style={{ listStyle: "none", padding: 0, margin: "40px 0 0", display: "flex", gap: 8, flexWrap: "wrap" }}>
                {post.tags.map((t) => (
                  <li key={t} className="mono" style={{ fontSize: 11.5, padding: "5px 10px", borderRadius: 99, border: "1px solid var(--border-2)", color: "var(--ink-2)" }}>{t}</li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </article>

      {more.length > 0 && (
        <Band tone="alt">
          <h2 className="display" style={{ margin: "0 0 28px", fontSize: "clamp(30px, 3.4vw, 44px)" }}>Keep reading</h2>
          <div className="post-list" style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16 }}>
            {more.map((p) => (
              <a key={p.slug} href={p.path} className="card post-card" style={{ padding: "26px 26px", display: "flex", flexDirection: "column", gap: 12, transition: "border-color .2s ease" }}>
                <PostMeta post={p} />
                <span className="display" style={{ fontSize: 26, lineHeight: 1.1 }}>{p.title}</span>
              </a>
            ))}
          </div>
          <style dangerouslySetInnerHTML={{ __html: `
            .post-card:hover { border-color: var(--accent); }
            @media (min-width: 900px) { .post-list { grid-template-columns: repeat(2, 1fr) !important; } }
          ` }} />
        </Band>
      )}

      <CtaBand />
    </Layout>
  );
}
