import React from "react";
import { Layout, PageHeader } from "../components/page-parts.jsx";

export default function NotFound() {
  return (
    <Layout>
      <PageHeader
        eyebrow="404 · Page not found"
        title="This page took the day off."
        lede="The page you're looking for doesn't exist or has moved. Here are some places to start instead."
      >
        <div style={{ marginTop: 36, display: "flex", gap: 12, flexWrap: "wrap", paddingBottom: 40 }}>
          <a href="/" className="btn btn-primary">Back to home <span className="arr">→</span></a>
          <a href="/services/ai-automation/" className="btn btn-ghost">AI automation</a>
          <a href="/work/" className="btn btn-ghost">Case studies</a>
          <a href="/#contact" className="btn btn-ghost">Contact us</a>
        </div>
      </PageHeader>
    </Layout>
  );
}
