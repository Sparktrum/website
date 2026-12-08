import React from "react";
import { CASES } from "../data/cases.js";
import { Layout, PageHeader, Band, CaseCards, CtaBand } from "../components/page-parts.jsx";

export default function WorkIndex({ breadcrumbs }) {
  return (
    <Layout>
      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow="Selected work · case studies"
        title="Case studies: software and automation we've shipped."
        lede="Most of our work lives behind login screens — dispatch consoles, seller centrals, shop-floor tablets. Here's what we actually built for logistics, retail, marketplace, healthcare-commerce and manufacturing teams, and why it mattered."
      />
      <Band tone="alt">
        <CaseCards cases={CASES} />
      </Band>
      <CtaBand title="Have a workflow that needs this kind of attention?" />
    </Layout>
  );
}
