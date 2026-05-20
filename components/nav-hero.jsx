// Nav + Hero with AI automation impact panel

const { useState, useEffect, useRef, useMemo } = React;

function SparkMark({ size = 22, color }) {
  const id = React.useId();
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden>
      <defs>
        <linearGradient id={`g-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFB429" />
          <stop offset="50%" stopColor="#F26B1F" />
          <stop offset="100%" stopColor="#E94B22" />
        </linearGradient>
      </defs>
      <path
        d="M20 2 L22.4 14.5 L28.6 5.4 L25.5 17.5 L37 9.2 L29.6 19.6 L40 20 L29.6 20.4 L37 30.8 L25.5 22.5 L28.6 34.6 L22.4 25.5 L20 38 L17.6 25.5 L11.4 34.6 L14.5 22.5 L3 30.8 L10.4 20.4 L0 20 L10.4 19.6 L3 9.2 L14.5 17.5 L11.4 5.4 L17.6 14.5 Z"
        fill={color || `url(#g-${id})`} />
      <circle cx="20" cy="20" r="3" fill="var(--bg)" />
    </svg>);

}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 30,
        background: scrolled ? "color-mix(in oklab, var(--bg) 88%, transparent)" : "transparent",
        backdropFilter: scrolled ? "saturate(140%) blur(14px)" : "none",
        WebkitBackdropFilter: scrolled ? "saturate(140%) blur(14px)" : "none",
        borderBottom: `1px solid ${scrolled ? "var(--border)" : "transparent"}`,
        transition: "all .25s ease"
      }}>
      <div
        className="wrap"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 72
        }}>
        <a href="#top" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <img
            src="https://www.sparktrum.com/wp-content/uploads/2021/04/cropped-Asset-1.png"
            alt="Sparktrum"
            style={{ display: "block", width: "134px", height: "50px", objectFit: "contain" }} />
        </a>

        <nav
          style={{
            display: "flex",
            gap: 32,
            fontSize: 14.5,
            color: "var(--ink-2)"
          }}>
          {[
          ["Services", "#services"],
          ["Products", "#products"],
          ["Work", "#work"],
          ["How we work", "#process"],
          ["Contact", "#contact"]].
          map(([label, href]) =>
          <a key={href} href={href} className="nav-link" style={{ position: "relative", padding: "8px 0" }}>
              {label}
            </a>
          )}
        </nav>

        <a href="#contact" className="btn btn-primary" style={{ padding: "10px 18px" }}>
          Start a project
          <span className="arr">→</span>
        </a>
      </div>
      <style>{`
        .nav-link::after {
          content: ""; position: absolute; left: 0; right: 0; bottom: 2px;
          height: 1px; background: var(--ink); transform: scaleX(0); transform-origin: left;
          transition: transform .25s ease;
        }
        .nav-link:hover::after { transform: scaleX(1); }
        @media (max-width: 820px) { nav { display: none !important; } }
      `}</style>
    </header>);

}

/* ----------------------- Hero AI Automation Impact Panel ----------------------- */

const AUTOMATION_TASKS = [
{
  name: "Customer inquiry",
  icon: "💬",
  manualLabel: "Manual ticket",
  aiLabel: "Agent-resolved",
  metrics: [
  { label: "Time per ticket", manual: "6h 12m", ai: "38s", manualPct: 100, aiPct: 1 },
  { label: "Cost per ticket", manual: "$4.20", ai: "$0.18", manualPct: 100, aiPct: 4 },
  { label: "Error rate", manual: "11.4%", ai: "0.6%", manualPct: 100, aiPct: 5 }],

  savings: "$182k / year"
},
{
  name: "Invoice processing",
  icon: "🧾",
  manualLabel: "AP clerk",
  aiLabel: "Agent-processed",
  metrics: [
  { label: "Time per invoice", manual: "14 min", ai: "11s", manualPct: 100, aiPct: 1.3 },
  { label: "Cost per invoice", manual: "$3.80", ai: "$0.12", manualPct: 100, aiPct: 3 },
  { label: "Posting errors", manual: "8.2%", ai: "0.3%", manualPct: 100, aiPct: 4 }],

  savings: "$94k / year"
},
{
  name: "Lead qualification",
  icon: "🎯",
  manualLabel: "SDR follow-up",
  aiLabel: "Agent-qualified",
  metrics: [
  { label: "Time to first reply", manual: "9h", ai: "12s", manualPct: 100, aiPct: 1 },
  { label: "Qualified rate", manual: "3.1%", ai: "24.6%", manualPct: 12, aiPct: 100, inverted: true },
  { label: "Cost per lead", manual: "$11.40", ai: "$0.42", manualPct: 100, aiPct: 4 }],

  savings: "$310k / year"
},
{
  name: "Data entry",
  icon: "📊",
  manualLabel: "Manual entry",
  aiLabel: "Agent-extracted",
  metrics: [
  { label: "Throughput / hr", manual: "42", ai: "11,840", manualPct: 1, aiPct: 100, inverted: true },
  { label: "Field accuracy", manual: "87%", ai: "99.4%", manualPct: 87, aiPct: 100, inverted: true },
  { label: "Cost per record", manual: "$0.34", ai: "$0.004", manualPct: 100, aiPct: 1 }],

  savings: "$67k / year"
}];


function AutomationPanel() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % AUTOMATION_TASKS.length), 4800);
    return () => clearInterval(t);
  }, []);

  const task = AUTOMATION_TASKS[idx];

  return (
    <div
      style={{
        position: "relative",
        background: "var(--ink)",
        color: "var(--bg)",
        borderRadius: 22,
        overflow: "hidden",
        boxShadow: "0 30px 80px -40px rgba(11, 26, 46, 0.45), 0 12px 28px -16px rgba(11,26,46,.25)",
        border: "1px solid color-mix(in oklab, var(--bg) 12%, var(--ink))"
      }}>
      {/* Header */}
      <div
        style={{
          padding: "18px 22px",
          borderBottom: "1px solid color-mix(in oklab, var(--bg) 12%, var(--ink))",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "color-mix(in oklab, var(--bg) 4%, var(--ink))"
        }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            style={{
              width: 8, height: 8, borderRadius: 99,
              background: "var(--accent)",
              boxShadow: "0 0 0 4px color-mix(in oklab, var(--accent) 25%, transparent)",
              animation: "pulse-dot 2s infinite ease-out"
            }} />
          <span className="mono" style={{ fontSize: 11, letterSpacing: ".14em", textTransform: "uppercase", color: "color-mix(in oklab, var(--bg) 75%, var(--ink))" }}>
            Automation Index · Live
          </span>
        </div>
        <div className="mono" style={{ fontSize: 10.5, color: "color-mix(in oklab, var(--bg) 55%, var(--ink))" }}>
          24,128 tasks today
        </div>
      </div>

      {/* Task selector tabs */}
      <div style={{ display: "flex", borderBottom: "1px solid color-mix(in oklab, var(--bg) 12%, var(--ink))" }}>
        {AUTOMATION_TASKS.map((t, i) =>
        <button
          key={t.name}
          onClick={() => setIdx(i)}
          style={{
            flex: 1,
            padding: "12px 8px",
            background: "transparent",
            border: "none",
            borderBottom: `2px solid ${i === idx ? "var(--accent)" : "transparent"}`,
            color: i === idx ? "var(--bg)" : "color-mix(in oklab, var(--bg) 55%, var(--ink))",
            fontFamily: "var(--font-mono)",
            fontSize: 10.5,
            letterSpacing: ".08em",
            textTransform: "uppercase",
            cursor: "pointer",
            transition: "all .25s ease",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6
          }}>
            <span style={{ fontSize: 14 }}>{t.icon}</span>
            <span className="hide-on-narrow">{t.name.split(" ")[0]}</span>
          </button>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: "26px 22px 22px" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 22, gap: 16, flexWrap: "wrap" }}>
          <div>
            <div className="mono" style={{ fontSize: 10.5, color: "color-mix(in oklab, var(--bg) 55%, var(--ink))", letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 6 }}>
              Workflow / {String(idx + 1).padStart(2, "0")}
            </div>
            <div className="display" style={{ fontSize: 30, lineHeight: 1, letterSpacing: "-0.01em" }}>
              {task.name}
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div className="mono" style={{ fontSize: 10, color: "color-mix(in oklab, var(--bg) 55%, var(--ink))", letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 4 }}>
              Saved
            </div>
            <div className="display" style={{ fontSize: 24, color: "var(--accent-2)", lineHeight: 1 }}>
              {task.savings}
            </div>
          </div>
        </div>

        {/* Metric rows */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {task.metrics.map((m, i) =>
          <MetricRow key={`${idx}-${i}`} m={m} delay={i * 0.08} />
          )}
        </div>
      </div>

      {/* Footer note */}
      <div
        style={{
          padding: "14px 22px",
          borderTop: "1px solid color-mix(in oklab, var(--bg) 12%, var(--ink))",
          background: "color-mix(in oklab, var(--bg) 4%, var(--ink))",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 11.5,
          color: "color-mix(in oklab, var(--bg) 65%, var(--ink))"
        }}>
        <span className="mono" style={{ letterSpacing: ".06em" }}>
          ↳ Composite of 6 production deployments
        </span>
        <span className="mono" style={{ color: "var(--accent-2)", letterSpacing: ".06em" }}>
          {idx + 1}/{AUTOMATION_TASKS.length}
        </span>
      </div>

      <style>{`
        @keyframes pulse-dot {
          0%, 100% { box-shadow: 0 0 0 4px color-mix(in oklab, var(--accent) 25%, transparent); }
          50% { box-shadow: 0 0 0 8px color-mix(in oklab, var(--accent) 10%, transparent); }
        }
        @keyframes barGrow {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        @keyframes fadeSlide {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 540px) {
          .hide-on-narrow { display: none; }
        }
      `}</style>
    </div>);

}

function MetricRow({ m, delay }) {
  return (
    <div style={{ animation: `fadeSlide .4s ${delay}s both ease-out` }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, alignItems: "baseline" }}>
        <span className="mono" style={{ fontSize: 11, letterSpacing: ".06em", color: "color-mix(in oklab, var(--bg) 60%, var(--ink))", textTransform: "uppercase" }}>
          {m.label}
        </span>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
          <span className="mono" style={{ fontSize: 12, color: "color-mix(in oklab, var(--bg) 50%, var(--ink))", textDecoration: "line-through" }}>
            {m.manual}
          </span>
          <span className="mono" style={{ fontSize: 14, color: "var(--accent-2)", fontWeight: 500 }}>
            {m.ai}
          </span>
        </div>
      </div>
      <div
        style={{
          height: 6,
          background: "color-mix(in oklab, var(--bg) 14%, var(--ink))",
          borderRadius: 99,
          position: "relative",
          overflow: "hidden"
        }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(90deg, var(--accent-2), var(--accent))",
            transformOrigin: "left",
            transform: `scaleX(${(m.inverted ? m.aiPct : 100 - m.aiPct) / 100})`,
            animation: `barGrow .8s ${delay + 0.1}s both cubic-bezier(.2,.7,.2,1)`,
            borderRadius: 99
          }} />
        
      </div>
    </div>);

}

/* ----------------------- Hero ----------------------- */

function Hero({ variant, panel = "carousel" }) {
  const isCarousel = panel === "carousel";
  const Panel =
    panel === "ops" ? OpsTerminal :
    panel === "reclaimed" ? ReclaimedPanel :
    panel === "graph" ? OrchestrationPanel :
    panel === "index" ? AutomationPanel :
    HeroCarousel;

  const eyebrowLabel =
    isCarousel ? "↓ The work, on autopilot" :
    panel === "ops" ? "↓ Live ops · real time" :
    panel === "reclaimed" ? "↓ Hours reclaimed, this quarter" :
    panel === "graph" ? "↓ How an agent thinks" :
    "↓ AI automation, in numbers";

  const footerLabel =
    isCarousel ? null :
    panel === "ops" ? "streaming · 6 deployments" :
    panel === "reclaimed" ? "composite Q2 / 2026" :
    panel === "graph" ? "live trace · ticket #4291" :
    "auto-cycle · 4 workflows";

  return (
    <section id="top" style={{ paddingTop: 24, paddingBottom: 80, position: "relative" }}>
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
          "radial-gradient(900px 500px at 85% -10%, var(--accent-soft), transparent 60%), radial-gradient(700px 400px at -10% 60%, color-mix(in oklab, var(--accent-2) 22%, transparent), transparent 65%)",
          pointerEvents: "none",
          zIndex: -1
        }} />
      <div className="wrap" style={{ paddingTop: 32 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: 56,
            alignItems: "center"
          }}
          className="hero-grid">
          <div>
            <div className="eyebrow label-dot" style={{ marginBottom: 28 }}>
              AI-first studio · Global team
            </div>

            {variant === "minimal" ?
            <h1 className="display" style={{ margin: 0, fontSize: "clamp(48px, 7.4vw, 116px)" }}>
                Less busywork.
                <br /><span className="serif-italic" style={{ color: "var(--accent)" }}>More signal.</span>
              </h1> :
            <h1 className="display" style={{ margin: 0, fontSize: "clamp(48px, 7.4vw, 116px)" }}>
                Automate the work
                <br />that <span className="serif-italic" style={{ color: "var(--accent)" }}>drains</span> your team.
              </h1>
            }

            <p
              style={{
                marginTop: 28,
                fontSize: "clamp(17px, 1.4vw, 20px)",
                color: "var(--ink-2)",
                maxWidth: "44ch",
                lineHeight: 1.5
              }}>
              Smart agents that handle the repetitive work — fewer errors, faster turnaround,
              a fraction of the cost. Built around how your team actually operates.
            </p>

            {/* Pillar value props */}
            <div
              style={{
                marginTop: 32,
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: "14px 20px",
                maxWidth: 480
              }}>
              {[
              ["↘", "Less error", "99.4% field accuracy"],
              ["⚡", "Less time", "Seconds, not hours"],
              ["✓", "More accuracy", "Audit trail per task"],
              ["$", "Less cost", "~95% lower per task"]].
              map(([icon, t, sub]) =>
              <div key={t} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <span
                  style={{
                    width: 28, height: 28,
                    borderRadius: 8,
                    background: "var(--accent-soft)",
                    color: "var(--accent)",
                    display: "grid", placeItems: "center",
                    fontFamily: "var(--font-mono)",
                    fontSize: 13,
                    flexShrink: 0
                  }}>
                    {icon}
                  </span>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: "var(--ink)", lineHeight: 1.2 }}>
                      {t}
                    </div>
                    <div className="mono" style={{ fontSize: 10.5, color: "var(--ink-3)", marginTop: 2, letterSpacing: ".02em" }}>
                      {sub}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div style={{ marginTop: 36, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href="#contact" className="btn btn-primary">
                Automate a workflow
                <span className="arr">→</span>
              </a>
              <a href="#products" className="btn btn-ghost">
                See Agentic Dialog
              </a>
            </div>
          </div>

          <div style={{ position: "relative" }}>
            <div
              className="mono"
              style={{
                position: "absolute",
                top: -28, left: 8,
                fontSize: 11,
                color: "var(--ink-3)",
                letterSpacing: ".12em",
                textTransform: "uppercase"
              }}>
              {eyebrowLabel}
            </div>
            <Panel />
            {footerLabel && (
              <div
                className="mono"
                style={{
                  position: "absolute",
                  bottom: -28, right: 8,
                  fontSize: 11,
                  color: "var(--ink-3)",
                  letterSpacing: ".08em"
                }}>
                {footerLabel}
              </div>
            )}
          </div>
        </div>

        {/* Stat strip under hero */}
        <div
          style={{
            marginTop: 96,
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: 28,
            paddingTop: 36,
            borderTop: "1px solid var(--border)"
          }}
          className="stat-strip">
          {[
          ["7+", "years building"],
          ["24", "products shipped"],
          ["6", "industries"],
          ["95%", "cost reduction"]].
          map(([n, l]) =>
          <div key={l}>
              <div className="display" style={{ fontSize: 56, lineHeight: 1, marginBottom: 8, letterSpacing: "-0.02em" }}>
                {n}
              </div>
              <div className="mono" style={{ fontSize: 11, color: "var(--ink-3)", textTransform: "uppercase", letterSpacing: ".1em" }}>
                {l}
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @media (min-width: 1000px) {
          .hero-grid { grid-template-columns: 1.05fr 0.95fr !important; gap: 80px !important; }
        }
        @media (max-width: 720px) {
          .stat-strip { grid-template-columns: repeat(2, 1fr) !important; gap: 24px !important; }
        }
      `}</style>
    </section>);

}

/* ----------------------- Agentic Dialog Chat Demo (used by products.jsx) ----------------------- */

const DEMO_CONVERSATION = [
{ from: "user", channel: "WhatsApp", text: "Hi, my order #A-2341 hasn't arrived. It was supposed to ship Tuesday." },
{
  from: "agent",
  text: "Hi Maya — I see order A-2341 for the linen set. It cleared the warehouse Tuesday 4:12pm and is currently at the Atlanta hub. Expected delivery is tomorrow before 6pm."
},
{ from: "user", channel: "WhatsApp", text: "Can I reroute it to my office?" },
{
  from: "agent",
  text: "Yes — I can redirect it once. Confirm: 240 Peachtree St NW, Suite 1800, Atlanta GA 30303. Reply YES to confirm.",
  action: "Calling shipping_api.reroute()"
},
{ from: "user", channel: "WhatsApp", text: "YES" },
{
  from: "agent",
  text: "Done. Redirect confirmed — driver notified. You'll get an updated tracking link in 2 minutes. Anything else?",
  resolved: true
}];


function ChatDemo() {
  const [step, setStep] = useState(0);
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (step >= DEMO_CONVERSATION.length) {
      const t = setTimeout(() => setStep(0), 4200);
      return () => clearTimeout(t);
    }
    const cur = DEMO_CONVERSATION[step];
    const isAgent = cur.from === "agent";
    if (isAgent) {
      setTyping(true);
      const t = setTimeout(() => {
        setTyping(false);
        setStep((s) => s + 1);
      }, 1400);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => setStep((s) => s + 1), 1100);
      return () => clearTimeout(t);
    }
  }, [step]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 9999, behavior: "smooth" });
    }
  }, [step, typing]);

  const visible = DEMO_CONVERSATION.slice(0, step);

  return (
    <div
      style={{
        position: "relative",
        background: "var(--bg)",
        border: "1px solid var(--border)",
        borderRadius: 22,
        boxShadow: "0 30px 80px -50px rgba(60, 30, 10, 0.35), 0 10px 24px -16px rgba(60,30,10,.12)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        height: 480
      }}>
      <div
        style={{
          padding: "14px 18px",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "var(--bg-2)"
        }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 32, height: 32, borderRadius: 99,
              background: "var(--accent)",
              display: "grid", placeItems: "center",
              color: "var(--bg)", fontFamily: "var(--font-display)",
              fontSize: 18, lineHeight: 1, fontStyle: "italic"
            }}>a</div>
          <div>
            <div style={{ fontSize: 13.5, fontWeight: 500 }}>Agentic Dialog</div>
            <div className="mono" style={{ fontSize: 10.5, color: "var(--ink-3)" }}>
              live · 4 channels
            </div>
          </div>
        </div>
        <div className="mono" style={{ fontSize: 10.5, color: "var(--ink-3)", display: "flex", gap: 12 }}>
          <span>chat</span><span>voice</span><span>sms</span><span style={{ color: "var(--accent)" }}>● whatsapp</span>
        </div>
      </div>

      <div
        ref={scrollRef}
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "18px",
          display: "flex",
          flexDirection: "column",
          gap: 12,
          background:
          "radial-gradient(ellipse at top right, color-mix(in oklab, var(--accent-soft) 60%, transparent), transparent 60%), var(--bg)"
        }}>
        {visible.map((m, i) => <ChatBubble key={i} msg={m} />)}
        {typing && <TypingBubble />}
      </div>

      <div
        style={{
          padding: "12px 16px",
          borderTop: "1px solid var(--border)",
          background: "var(--bg)",
          display: "flex",
          alignItems: "center",
          gap: 10
        }}>
        <div
          style={{
            flex: 1,
            height: 38,
            borderRadius: 99,
            border: "1px solid var(--border)",
            padding: "0 16px",
            display: "flex",
            alignItems: "center",
            color: "var(--ink-3)",
            fontSize: 13.5
          }}>
          Try it on whatsapp · +1 415 906 3809
        </div>
        <div
          style={{
            width: 38, height: 38, borderRadius: 99,
            background: "var(--ink)", color: "var(--bg)",
            display: "grid", placeItems: "center", fontSize: 14
          }}>→</div>
      </div>
    </div>);

}

function ChatBubble({ msg }) {
  const isAgent = msg.from === "agent";
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: isAgent ? "flex-start" : "flex-end",
        gap: 4,
        animation: "fadeUp .35s ease both"
      }}>
      <div
        style={{
          maxWidth: "82%",
          padding: "10px 14px",
          borderRadius: isAgent ? "4px 16px 16px 16px" : "16px 4px 16px 16px",
          background: isAgent ? "var(--bg-2)" : "var(--ink)",
          color: isAgent ? "var(--ink)" : "var(--bg)",
          border: isAgent ? "1px solid var(--border)" : "1px solid var(--ink)",
          fontSize: 13.5,
          lineHeight: 1.45
        }}>
        {msg.text}
      </div>
      {msg.action &&
      <div className="mono" style={{ fontSize: 10.5, color: "var(--electric)", marginLeft: 4, display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ display: "inline-block", width: 5, height: 5, borderRadius: 99, background: "var(--electric)" }} />
          {msg.action}
        </div>
      }
      {msg.resolved &&
      <div className="mono" style={{ fontSize: 10.5, color: "var(--electric)", marginLeft: 4 }}>
          ✓ resolved · 38s · no handoff
        </div>
      }
      <style>{`
        @keyframes fadeUp { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%, 100% { opacity: .3; transform: translateY(0); } 50% { opacity: 1; transform: translateY(-2px); } }
      `}</style>
    </div>);

}

function TypingBubble() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
      <div
        style={{
          padding: "12px 16px",
          borderRadius: "4px 16px 16px 16px",
          background: "var(--bg-2)",
          border: "1px solid var(--border)",
          display: "flex",
          gap: 4
        }}>
        {[0, 1, 2].map((i) =>
        <span
          key={i}
          style={{
            width: 6, height: 6, borderRadius: 99,
            background: "var(--ink-3)",
            animation: `pulse 1s ${i * 0.15}s infinite ease-in-out`
          }} />
        )}
      </div>
    </div>);

}

/* Clients strip */
function ClientStrip() {
  const clients = ["Syala Collections", "Pulseuniform", "Farjazz", "Rajby", "VanWala", "Volkswagen"];
  return (
    <section style={{ padding: "24px 0 32px", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
      <div className="wrap" style={{ display: "flex", alignItems: "center", gap: 40, flexWrap: "wrap", justifyContent: "space-between" }}>
        <div className="mono" style={{ fontSize: 11, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--ink-3)" }}>
          Building with teams at
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px 40px", alignItems: "center" }}>
          {clients.map((c) =>
          <span
            key={c}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 22,
              color: "var(--ink-2)",
              fontStyle: c.includes("Volkswagen") ? "italic" : "normal"
            }}>
              {c}
            </span>
          )}
        </div>
      </div>
    </section>);

}

Object.assign(window, { Nav, Hero, ClientStrip, SparkMark, ChatDemo });