// Contact + Footer

import React from "react";
import { SITE } from "../data/site.js";

const EMPTY_FORM = { name: "", company: "", email: "", scope: "Process Automation", budget: "$25k–$75k", message: "" };

function Contact() {
  const [form, setForm] = React.useState(EMPTY_FORM);
  const [status, setStatus] = React.useState("idle"); // idle | sending | sent | error
  const honeypot = React.useRef(null);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (honeypot.current?.value) return; // bot filled the hidden field
    setStatus("sending");
    try {
      const res = await fetch(SITE.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          company: form.company,
          email: form.email,
          scope: form.scope,
          budget: form.budget,
          message: form.message,
          page: window.location.href,
          _subject: `New enquiry: ${form.scope}${form.company ? ` — ${form.company}` : ""}`,
          _replyto: form.email,
          _template: "table",
          _captcha: "false",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) === "false") throw new Error(data.message || `HTTP ${res.status}`);
      setStatus("sent");
      window.dispatchEvent(new CustomEvent("sparktrum:lead", { detail: { scope: form.scope } }));
    } catch (err) {
      console.error("Contact form failed:", err);
      setStatus("error");
    }
  };

  const mailtoFallback = `mailto:${SITE.email}?subject=${encodeURIComponent(`Enquiry: ${form.scope}`)}&body=${encodeURIComponent(
    `Name: ${form.name}\nCompany: ${form.company}\nBudget: ${form.budget}\n\n${form.message}`
  )}`;

  return (
    <section id="contact" style={{ borderTop: "1px solid var(--border)", background: "var(--bg-2)" }}>
      <div className="wrap" style={{ paddingTop: 96, paddingBottom: 96 }}>
        <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr", gap: 56 }}>
          <div>
            <div className="eyebrow label-dot" style={{ marginBottom: 24 }}>Let's talk</div>
            <h2 className="display" style={{ margin: 0, fontSize: "clamp(48px, 6vw, 92px)", lineHeight: 0.95, marginBottom: 28, letterSpacing: "-0.015em" }}>
              Tell us where your team is <span className="serif-italic" style={{ color: "var(--accent-ink)" }}>stuck.</span>
            </h2>
            <p style={{ color: "var(--ink-2)", fontSize: 17, lineHeight: 1.55, maxWidth: "46ch", marginBottom: 40 }}>
              The first conversation is a 30-minute call. We listen, ask a lot of questions,
              and tell you honestly whether we can help. No deck, no pitch.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 18, marginBottom: 36 }}>
              <ContactRow label="Email" value={SITE.email} href={`mailto:${SITE.email}`} />
              <ContactRow label="Phone" value={SITE.phone} href={`tel:${SITE.phoneE164}`} />
              <ContactRow label="WhatsApp" value="Try Agentic Dialog live" href={SITE.whatsapp} external />
            </div>

            <div
              className="mono"
              style={{
                padding: "14px 16px",
                borderRadius: 14,
                border: "1px dashed var(--border-2)",
                fontSize: 11.5,
                color: "var(--ink-3)",
                letterSpacing: ".06em",
                lineHeight: 1.6
              }}>
              
              ↪ also available: design partner conversations for FinSight (ideation phase).
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            aria-label="Contact Sparktrum"
            style={{
              background: "var(--bg)",
              border: "1px solid var(--border)",
              borderRadius: 22,
              padding: 28,
              position: "relative",
              display: "flex",
              flexDirection: "column",
              gap: 18
            }}>
            
            {status === "sent" ?
            <div role="status" style={{ padding: "48px 8px", textAlign: "center" }}>
                <div className="display" style={{ fontSize: 48, lineHeight: 1, marginBottom: 14 }}>
                  Thanks, {form.name.split(" ")[0] || "friend"}.
                </div>
                <p style={{ color: "var(--ink-2)", maxWidth: "36ch", margin: "0 auto" }}>
                  We'll be in touch within one business day — usually faster.
                </p>
                <button
                type="button"
                onClick={() => {setStatus("idle");setForm(EMPTY_FORM);}}
                className="btn btn-ghost"
                style={{ marginTop: 28 }}>
                
                  Send another
                </button>
              </div> :

            <>
                <div className="row">
                  <Field label="Name" name="name" autoComplete="name" required value={form.name} onChange={update("name")} placeholder="Maya Patel" />
                  <Field label="Company" name="company" autoComplete="organization" value={form.company} onChange={update("company")} placeholder="Acme Inc." />
                </div>
                <Field label="Email" name="email" type="email" autoComplete="email" required value={form.email} onChange={update("email")} placeholder="maya@acme.com" />
                <div className="row">
                  <Select label="What's the work?" value={form.scope} onChange={update("scope")}
                options={["Process Automation", "Software Development", "Agentic Dialog", "FinSight (design partner)", "Not sure yet"]} />
                  <Select label="Budget" value={form.budget} onChange={update("budget")}
                options={["< $25k", "$25k–$75k", "$75k–$250k", "$250k+", "Exploring"]} />
                </div>
                <Field label="Where is your team stuck?" name="message" multi required value={form.message} onChange={update("message")}
              placeholder="Tell us about the repetitive work — what your team does daily that you wish a system handled." />
                {/* Honeypot: hidden from people, bots fill it in */}
                <input ref={honeypot} type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true"
              style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
                {status === "error" &&
              <div role="alert" style={{ padding: "12px 14px", borderRadius: 12, background: "var(--accent-soft)", color: "var(--ink)", fontSize: 14 }}>
                    Sorry — that didn't go through. Please try again, or{" "}
                    <a href={mailtoFallback} className="text-link">email us directly</a>.
                  </div>
              }
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8, gap: 12, flexWrap: "wrap" }}>
                  <div className="mono" style={{ fontSize: 11, color: "var(--ink-3)" }}>
                    We reply within 1 business day.{" "}
                    <a href="/privacy/" style={{ textDecoration: "underline" }}>Privacy</a>
                  </div>
                  <button type="submit" className="btn btn-primary" disabled={status === "sending"} style={status === "sending" ? { opacity: .7, cursor: "wait" } : undefined}>
                    {status === "sending" ? "Sending…" : "Send message"}
                    <span className="arr">→</span>
                  </button>
                </div>
              </>
            }
          </form>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media (min-width: 960px) {
          .contact-grid { grid-template-columns: 1.05fr 0.95fr !important; gap: 80px !important; }
        }
        .row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        @media (max-width: 560px) { .row { grid-template-columns: 1fr; } }
      ` }} />
    </section>);

}

function ContactRow({ label, value, href, external }) {
  const Comp = href ? "a" : "div";
  return (
    <Comp
      href={href}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
      style={{
        display: "grid",
        gridTemplateColumns: "100px 1fr 20px",
        gap: 16,
        alignItems: "baseline",
        padding: "12px 0",
        borderTop: "1px solid var(--border)",
        textDecoration: "none",
        color: "inherit"
      }}>
      
      <span className="mono" style={{ fontSize: 11, color: "var(--ink-3)", letterSpacing: ".1em", textTransform: "uppercase" }}>
        {label}
      </span>
      <span className="display" style={{ fontSize: 22 }}>{value}</span>
      {href && <span style={{ color: "var(--ink-3)" }}>↗</span>}
    </Comp>);

}

function Field({ label, multi, ...rest }) {
  const Tag = multi ? "textarea" : "input";
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <span className="mono" style={{ fontSize: 10.5, color: "var(--ink-3)", letterSpacing: ".1em", textTransform: "uppercase" }}>
        {label}
      </span>
      <Tag
        {...rest}
        rows={multi ? 4 : undefined}
        style={{
          font: "inherit",
          padding: "12px 14px",
          background: "var(--bg-2)",
          border: "1px solid var(--border)",
          borderRadius: 12,
          color: "var(--ink)",
          outline: "none",
          resize: multi ? "vertical" : "none",
          fontSize: 14.5
        }}
        onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
        onBlur={(e) => e.target.style.borderColor = "var(--border)"} />
      
    </label>);

}

function Select({ label, options, ...rest }) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <span className="mono" style={{ fontSize: 10.5, color: "var(--ink-3)", letterSpacing: ".1em", textTransform: "uppercase" }}>
        {label}
      </span>
      <select
        {...rest}
        style={{
          font: "inherit",
          padding: "12px 14px",
          background: "var(--bg-2)",
          border: "1px solid var(--border)",
          borderRadius: 12,
          color: "var(--ink)",
          outline: "none",
          fontSize: 14.5,
          appearance: "none",
          backgroundImage:
          "linear-gradient(45deg, transparent 50%, var(--ink-3) 50%), linear-gradient(135deg, var(--ink-3) 50%, transparent 50%)",
          backgroundPosition: "calc(100% - 18px) 50%, calc(100% - 13px) 50%",
          backgroundSize: "5px 5px, 5px 5px",
          backgroundRepeat: "no-repeat",
          paddingRight: 32
        }}>
        
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>);

}

function Footer() {
  return (
    <footer style={{ background: "var(--ink)", color: "var(--bg)", padding: "80px 0 40px" }}>
      <div className="wrap">
        <div
          className="footer-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: 48,
            paddingBottom: 56,
            borderBottom: "1px solid color-mix(in oklab, var(--bg) 18%, var(--ink))"
          }}>
          
          <div>
            <a href="/" aria-label="Sparktrum home" style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
              <img
                src="/logo.png"
                alt="Sparktrum"
                width="107"
                height="40"
                loading="lazy"
                style={{ height: 40, width: "auto", display: "block", filter: "brightness(0) invert(1)" }}
              />
            </a>
            <p className="display" style={{ fontSize: 28, lineHeight: 1.15, margin: 0, maxWidth: "20ch", color: "var(--bg)" }}>
              Less busywork. <span className="serif-italic" style={{ color: "var(--accent-2)" }}>More signal.</span>
            </p>
          </div>

          <FooterCol title="Services">
            <a href="/services/ai-automation/">AI process automation</a>
            <a href="/services/software-development/">Software development</a>
            <a href="/work/">Case studies</a>
            <a href="/blog/">Insights</a>
            <a href="/about/">About us</a>
          </FooterCol>

          <FooterCol title="Products">
            <a href="/products/agentic-dialog/">Agentic Dialog</a>
            <a href="/products/finsight/">FinSight</a>
            <a href="/#contact">Design partners</a>
          </FooterCol>

          <FooterCol title="Talk">
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={`tel:${SITE.phoneE164}`}>{SITE.phone}</a>
            <address style={{ fontStyle: "normal", color: "color-mix(in oklab, var(--bg) 55%, var(--ink))" }}>
              {SITE.locality}, {SITE.regionName}, United States
            </address>
          </FooterCol>

          <FooterCol title="Elsewhere">
            {SITE.socials.map((s) =>
            <a key={s.href} href={s.href} target="_blank" rel="noopener me">{s.label} ↗</a>
            )}
          </FooterCol>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 28, gap: 16, flexWrap: "wrap" }}>
          <div className="mono" style={{ fontSize: 11, color: "color-mix(in oklab, var(--bg) 55%, var(--ink))", letterSpacing: ".08em" }}>
            © {__BUILD_YEAR__} Sparktrum · est. {SITE.foundingYear}
          </div>
          <div className="mono" style={{ fontSize: 11, color: "color-mix(in oklab, var(--bg) 55%, var(--ink))", display: "flex", gap: 22 }}>
            <a href="/privacy/">Privacy</a>
            <a href="/terms/">Terms</a>
            <span>v3.0 — May 2026</span>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        footer a { color: var(--bg); text-decoration: none; transition: color .2s ease; }
        footer a:hover { color: var(--accent-2); }
        @media (min-width: 900px) {
          .footer-grid { grid-template-columns: 2fr 1fr 1fr 1fr 1fr !important; gap: 40px !important; }
        }
      ` }} />
    </footer>);

}

function FooterCol({ title, children }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div className="mono" style={{ fontSize: 10.5, color: "color-mix(in oklab, var(--bg) 65%, var(--ink))", letterSpacing: ".12em", textTransform: "uppercase", marginBottom: 6 }}>
        {title}
      </div>
      {React.Children.map(children, (c, i) =>
      <div key={i} style={{ fontSize: 14, color: "color-mix(in oklab, var(--bg) 90%, var(--ink))" }}>
          {c}
        </div>
      )}
    </div>);

}

function MissionBand() {
  return (
    <section style={{ background: "var(--accent)", color: "#fff", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", position: "relative", overflow: "hidden" }}>
      <div aria-hidden style={{ position: "absolute", inset: 0, background: "radial-gradient(800px 400px at 90% 50%, var(--accent-2), transparent 60%)", opacity: .55, pointerEvents: "none" }} />
      <div className="wrap" style={{ paddingTop: 96, paddingBottom: 96, position: "relative" }}>
        <div className="mono" style={{ fontSize: 11, letterSpacing: ".14em", textTransform: "uppercase", color: "rgba(255,255,255,.85)", marginBottom: 28, display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ display: "inline-block", width: 24, height: 1, background: "#fff" }} />
          Why we exist
        </div>
        <p className="display" style={{ fontSize: "clamp(36px, 5vw, 72px)", lineHeight: 1.03, margin: 0, maxWidth: "22ch", letterSpacing: "-0.015em", color: "#fff" }}>
          Every business has a list of tasks <span className="serif-italic" style={{ color: "#0B1A2E" }}>no one</span> should have been doing in the first place.{" "}
          <span style={{ color: "var(--accent-2)" }}>We come for those.</span>
        </p>
      </div>
    </section>);

}

export { Contact, Footer, MissionBand };