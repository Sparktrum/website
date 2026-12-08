import React from "react";
import { SITE } from "../data/site.js";
import { Layout, PageHeader } from "../components/page-parts.jsx";

// NOTE: Generic starting text — have it reviewed by counsel before launch.
export const LEGAL_UPDATED = "December 8, 2026";

function Privacy() {
  return (
    <>
      <p>
        This policy explains what information {SITE.name} (“we”, “us”) collects when you visit sparktrum.com or contact us,
        how we use it, and the choices you have.
      </p>
      <h2>Information we collect</h2>
      <ul>
        <li><strong>Information you send us.</strong> When you use our contact form, email or call us, we receive what you choose to share — such as your name, company, email address, phone number and the details of your project.</li>
        <li><strong>Analytics.</strong> We may use Google Analytics to understand how visitors use the site (pages viewed, approximate location, device and browser). It uses cookies; you can block them in your browser or with Google's <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener">opt-out add-on</a>.</li>
        <li><strong>Technical information.</strong> Like most websites, our hosting provider records standard server logs (IP address, browser type, pages requested, date and time) to keep the site secure and working.</li>
        <li><strong>Product demos.</strong> If you try a demo of one of our products, such as Agentic Dialog, the messages you send are processed to generate responses and may be reviewed to improve the product. Please don't share sensitive personal information in demos.</li>
      </ul>
      <h2>How we use information</h2>
      <ul>
        <li>To reply to your enquiry and discuss a potential project.</li>
        <li>To provide, operate, secure and improve our website, services and products.</li>
        <li>To meet legal, accounting and regulatory obligations.</li>
      </ul>
      <p>We do not sell your personal information.</p>
      <h2>Sharing</h2>
      <p>
        We share information only with service providers who help us run our business — for example hosting, email,
        analytics (Google Analytics) and our contact-form delivery service (FormSubmit, which forwards form submissions to
        our inbox) — or where required by law.
      </p>
      <h2>Retention</h2>
      <p>We keep enquiry information for as long as needed to respond and to maintain a record of our business relationship, and then delete or anonymise it.</p>
      <h2>Your choices and rights</h2>
      <p>
        You can ask us to access, correct or delete the personal information we hold about you by emailing{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. Depending on where you live, you may have additional rights under
        local law, and we will honour them.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about this policy: <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or {SITE.phone}.
      </p>
    </>
  );
}

function Terms() {
  return (
    <>
      <p>
        These terms govern your use of sparktrum.com (the “site”), operated by {SITE.name}. By using the site you agree to them.
        Client engagements are governed by separate written agreements, which take precedence over these terms.
      </p>
      <h2>Use of the site</h2>
      <p>You may browse and share the site for lawful purposes. Don't attempt to disrupt it, access it without authorisation, or use it to send spam or malicious content.</p>
      <h2>Content and intellectual property</h2>
      <p>
        The text, design, graphics, logos and code on this site belong to {SITE.name} or its licensors. Third-party names and
        trademarks belong to their respective owners. You may not reuse our content without written permission.
      </p>
      <h2>Product demos</h2>
      <p>
        Demos such as Agentic Dialog are provided “as is” for evaluation. They may change, be unavailable or produce inaccurate
        output, and shouldn't be relied on for decisions.
      </p>
      <h2>No warranty and limitation of liability</h2>
      <p>
        The site is provided “as is”, without warranties of any kind. To the extent permitted by law, {SITE.name} is not liable
        for any indirect or consequential loss arising from your use of the site.
      </p>
      <h2>Third-party links</h2>
      <p>The site links to third-party services (for example social networks). We're not responsible for their content or practices.</p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of the State of {SITE.regionName}, United States.</p>
      <h2>Contact</h2>
      <p>
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a> · {SITE.phone}
      </p>
    </>
  );
}

export default function LegalPage({ kind, breadcrumbs }) {
  const isPrivacy = kind === "privacy";
  return (
    <Layout>
      <PageHeader breadcrumbs={breadcrumbs} eyebrow={`Legal · Last updated ${LEGAL_UPDATED}`} title={isPrivacy ? "Privacy policy" : "Terms of use"} />
      <section style={{ borderTop: "1px solid var(--border)" }}>
        <div className="wrap" style={{ padding: "64px var(--pad) 96px" }}>
          <div className="prose">{isPrivacy ? <Privacy /> : <Terms />}</div>
        </div>
      </section>
    </Layout>
  );
}
