// Contact + Footer

function Contact() {
  const [form, setForm] = React.useState({ name: "", company: "", email: "", scope: "Process Automation", budget: "$25k–$75k", message: "" });
  const [sent, setSent] = React.useState(false);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <section id="contact" style={{ borderTop: "1px solid var(--border)", background: "var(--bg-2)" }}>
      <div className="wrap" style={{ padding: "96px 0" }}>
        <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr", gap: 56 }}>
          <div>
            <div className="eyebrow label-dot" style={{ marginBottom: 24 }}>Let's talk</div>
            <h2 className="display" style={{ margin: 0, fontSize: "clamp(48px, 6vw, 92px)", lineHeight: 0.95, marginBottom: 28, letterSpacing: "-0.015em" }}>
              Tell us where your team is <span className="serif-italic" style={{ color: "var(--accent)" }}>stuck.</span>
            </h2>
            <p style={{ color: "var(--ink-2)", fontSize: 17, lineHeight: 1.55, maxWidth: "46ch", marginBottom: 40 }}>
              The first conversation is a 30-minute call. We listen, ask a lot of questions,
              and tell you honestly whether we can help. No deck, no pitch.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 18, marginBottom: 36 }}>
              <ContactRow label="Email" value="contact@sparktrum.com" href="mailto:contact@sparktrum.com" />
              <ContactRow label="Phone" value="+1 415 906 3809" href="tel:+14159063809" />
              <ContactRow label="WhatsApp" value="Try Agentic Dialog live" href="#" />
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
            onSubmit={(e) => {e.preventDefault();setSent(true);}}
            style={{
              background: "var(--bg)",
              border: "1px solid var(--border)",
              borderRadius: 22,
              padding: 28,
              display: "flex",
              flexDirection: "column",
              gap: 18
            }}>
            
            {sent ?
            <div style={{ padding: "48px 8px", textAlign: "center" }}>
                <div className="display" style={{ fontSize: 48, lineHeight: 1, marginBottom: 14 }}>
                  Thanks, {form.name.split(" ")[0] || "friend"}.
                </div>
                <p style={{ color: "var(--ink-2)", maxWidth: "36ch", margin: "0 auto" }}>
                  We'll be in touch within one business day — usually faster.
                </p>
                <button
                type="button"
                onClick={() => {setSent(false);setForm({ name: "", company: "", email: "", scope: "Process Automation", budget: "$25k–$75k", message: "" });}}
                className="btn btn-ghost"
                style={{ marginTop: 28 }}>
                
                  Send another
                </button>
              </div> :

            <>
                <div className="row">
                  <Field label="Name" value={form.name} onChange={update("name")} placeholder="Maya Patel" />
                  <Field label="Company" value={form.company} onChange={update("company")} placeholder="Acme Inc." />
                </div>
                <Field label="Email" type="email" required value={form.email} onChange={update("email")} placeholder="maya@acme.com" />
                <div className="row">
                  <Select label="What's the work?" value={form.scope} onChange={update("scope")}
                options={["Process Automation", "Software Development", "Agentic Dialog", "FinSight (design partner)", "Not sure yet"]} />
                  <Select label="Budget" value={form.budget} onChange={update("budget")}
                options={["< $25k", "$25k–$75k", "$75k–$250k", "$250k+", "Exploring"]} />
                </div>
                <Field label="Where is your team stuck?" multi value={form.message} onChange={update("message")}
              placeholder="Tell us about the repetitive work — what your team does daily that you wish a system handled." />
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8, gap: 12, flexWrap: "wrap" }}>
                  <div className="mono" style={{ fontSize: 11, color: "var(--ink-3)" }}>
                    We reply within 1 business day.
                  </div>
                  <button type="submit" className="btn btn-primary">
                    Send message
                    <span className="arr">→</span>
                  </button>
                </div>
              </>
            }
          </form>
        </div>
      </div>

      <style>{`
        @media (min-width: 960px) {
          .contact-grid { grid-template-columns: 1.05fr 0.95fr !important; gap: 80px !important; }
        }
        .row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        @media (max-width: 560px) { .row { grid-template-columns: 1fr; } }
      `}</style>
    </section>);

}

function ContactRow({ label, value, href }) {
  const Comp = href ? "a" : "div";
  return (
    <Comp
      href={href}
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
            <a href="#top" style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
              <img
                src="https://www.sparktrum.com/wp-content/uploads/2021/04/cropped-Asset-1.png"
                alt="Sparktrum"
                style={{ height: 40, width: "auto", display: "block", filter: "brightness(0) invert(1)" }}
              />
            </a>
            <p className="display" style={{ fontSize: 28, lineHeight: 1.15, margin: 0, maxWidth: "20ch", color: "var(--bg)" }}>
              Less busywork. <span className="serif-italic" style={{ color: "var(--accent-2)" }}>More signal.</span>
            </p>
          </div>

          <FooterCol title="Studio">
            <a href="#services">Services</a>
            <a href="#products">Products</a>
            <a href="#work">Work</a>
            <a href="#process">How we work</a>
          </FooterCol>

          <FooterCol title="Products">
            <a href="#products">Agentic Dialog</a>
            <a href="#products">FinSight</a>
            <a href="#contact">Design partners</a>
          </FooterCol>

          <FooterCol title="Talk">
            <a href="mailto:contact@sparktrum.com">contact@sparktrum.com</a>
            <a href="tel:+14159063809">+1 415 906 3809</a>
            <span style={{ color: "color-mix(in oklab, var(--bg) 55%, var(--ink))" }}>Georgia, United States</span>
          </FooterCol>

          <FooterCol title="Elsewhere">
            <a href="https://www.linkedin.com/company/sparktrum" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="https://www.twitter.com/sparktrum" target="_blank" rel="noreferrer">Twitter / X ↗</a>
            <a href="https://www.instagram.com/sparktrum" target="_blank" rel="noreferrer">Instagram ↗</a>
            <a href="https://www.facebook.com/sparktrum.io" target="_blank" rel="noreferrer">Facebook ↗</a>
          </FooterCol>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 28, gap: 16, flexWrap: "wrap" }}>
          <div className="mono" style={{ fontSize: 11, color: "color-mix(in oklab, var(--bg) 55%, var(--ink))", letterSpacing: ".08em" }}>
            © 2026 sparktrum · est. 2019
          </div>
          <div className="mono" style={{ fontSize: 11, color: "color-mix(in oklab, var(--bg) 55%, var(--ink))", display: "flex", gap: 22 }}>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <span>v3.0 — May 2026</span>
          </div>
        </div>
      </div>

      <style>{`
        footer a { color: var(--bg); text-decoration: none; transition: color .2s ease; }
        footer a:hover { color: var(--accent-2); }
        @media (min-width: 900px) {
          .footer-grid { grid-template-columns: 2fr 1fr 1fr 1fr 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </footer>);

}

function FooterCol({ title, children }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div className="mono" style={{ fontSize: 10.5, color: "color-mix(in oklab, var(--bg) 45%, var(--ink))", letterSpacing: ".12em", textTransform: "uppercase", marginBottom: 6 }}>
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
      <div className="wrap" style={{ padding: "96px 0", position: "relative" }}>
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

Object.assign(window, { Contact, Footer, MissionBand });