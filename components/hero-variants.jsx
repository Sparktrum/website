// Hero right-panel variants
// AutomationPanel ("Index" — dashboard) lives in nav-hero.jsx

/* ============================================================================
   VARIANT 2 — Live Ops Terminal
   A real-time scrolling activity log. Engineer-credible.
   ============================================================================ */

const OPS_AGENTS = ["agent.cs", "agent.ap", "agent.sdr", "agent.data", "agent.cs", "agent.ap", "agent.cs", "agent.data"];
const OPS_TEMPLATES = [
  { kind: "pickup", text: (i) => `picked ticket #${i}`, color: "var(--accent-2)" },
  { kind: "resolve", text: (i) => `✓ resolved #${i}  ·  ${(Math.random() * 60 + 15).toFixed(0)}s  ·  $${(Math.random() * 5 + 2).toFixed(2)} saved`, color: "#7CE38B" },
  { kind: "invoice", text: (i) => `processing invoice INV-${i}`, color: "var(--accent-2)" },
  { kind: "posted", text: (i) => `✓ posted INV-${i}  ·  ${(Math.random() * 18 + 6).toFixed(0)}s  ·  0 errors`, color: "#7CE38B" },
  { kind: "qual", text: (i) => `qualified lead L-${i}  ·  hot`, color: "#7CE38B" },
  { kind: "extract", text: (i) => `extracted ${(Math.random() * 900 + 200).toFixed(0)} records  ·  99.4% accuracy`, color: "#7CE38B" },
  { kind: "handoff", text: (i) => `⇡ handed off to human  ·  ticket #${i}  ·  context attached`, color: "#FFB429" },
  { kind: "tool", text: (i) => `calling shipping_api.reroute()  ·  ticket #${i}`, color: "var(--electric, #6FB1FF)" },
];

function genLogLine(seed) {
  const agent = OPS_AGENTS[Math.floor(Math.random() * OPS_AGENTS.length)];
  const tpl = OPS_TEMPLATES[Math.floor(Math.random() * OPS_TEMPLATES.length)];
  const id = (4000 + Math.floor(Math.random() * 6000)).toString();
  const now = new Date();
  const ts = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
  return { id: seed, ts, agent, text: tpl.text(id), color: tpl.color };
}

function OpsTerminal() {
  const [lines, setLines] = React.useState(() => Array.from({ length: 8 }, (_, i) => genLogLine(i)));
  const [tasks, setTasks] = React.useState(24128);
  const [saved, setSaved] = React.useState(186420);
  const seedRef = React.useRef(8);
  const scrollRef = React.useRef(null);

  React.useEffect(() => {
    const id = setInterval(() => {
      seedRef.current += 1;
      const newLine = genLogLine(seedRef.current);
      setLines((ls) => [...ls.slice(-50), newLine]);
      setTasks((t) => t + 1);
      setSaved((s) => s + Math.floor(Math.random() * 12) + 2);
    }, 900 + Math.random() * 900);
    return () => clearInterval(id);
  }, []);

  React.useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [lines]);

  return (
    <div
      style={{
        position: "relative",
        background: "#0B1A2E",
        color: "var(--bg)",
        borderRadius: 22,
        overflow: "hidden",
        boxShadow: "0 30px 80px -40px rgba(11, 26, 46, 0.45), 0 12px 28px -16px rgba(11,26,46,.25)",
        border: "1px solid color-mix(in oklab, var(--bg) 12%, #0B1A2E)",
        height: 540,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "16px 20px",
          borderBottom: "1px solid color-mix(in oklab, var(--bg) 12%, #0B1A2E)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "rgba(255,255,255,.03)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            style={{
              width: 8, height: 8, borderRadius: 99,
              background: "#7CE38B",
              animation: "pulse-dot 2s infinite ease-out",
              boxShadow: "0 0 0 4px color-mix(in oklab, #7CE38B 25%, transparent)",
            }}
          />
          <span className="mono" style={{ fontSize: 11, letterSpacing: ".14em", textTransform: "uppercase", color: "rgba(255,255,255,.75)" }}>
            Live ops · production
          </span>
        </div>
        <div className="mono" style={{ fontSize: 10.5, color: "rgba(255,255,255,.55)" }}>
          us-east-1
        </div>
      </div>

      {/* Stats bar */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          borderBottom: "1px solid color-mix(in oklab, var(--bg) 12%, #0B1A2E)",
          background: "rgba(255,255,255,.02)",
        }}
      >
        {[
          ["Tasks today", tasks.toLocaleString(), "+1.2k/hr"],
          ["Saved", `$${saved.toLocaleString()}`, "this month"],
          ["Active agents", "12", "online"],
        ].map(([l, v, sub], i) => (
          <div
            key={l}
            style={{
              padding: "14px 16px",
              borderRight: i < 2 ? "1px solid color-mix(in oklab, var(--bg) 12%, #0B1A2E)" : "none",
            }}
          >
            <div className="mono" style={{ fontSize: 9.5, color: "rgba(255,255,255,.5)", letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 4 }}>
              {l}
            </div>
            <div className="mono" style={{ fontSize: 17, color: "var(--accent-2)", letterSpacing: "-0.005em", lineHeight: 1 }}>
              {v}
            </div>
            <div className="mono" style={{ fontSize: 9.5, color: "rgba(255,255,255,.45)", marginTop: 4 }}>
              {sub}
            </div>
          </div>
        ))}
      </div>

      {/* Log scroll */}
      <div
        ref={scrollRef}
        style={{
          flex: 1,
          overflow: "hidden",
          padding: "14px 18px",
          fontFamily: "var(--font-mono)",
          fontSize: 12,
          lineHeight: 1.6,
          background:
            "radial-gradient(600px 220px at 100% 0%, color-mix(in oklab, var(--accent) 18%, transparent), transparent 60%)",
        }}
      >
        {lines.slice(-20).map((line) => (
          <div
            key={line.id}
            style={{
              display: "grid",
              gridTemplateColumns: "70px 90px 1fr",
              gap: 12,
              animation: "logIn .35s ease-out both",
              opacity: 0.88,
            }}
          >
            <span style={{ color: "rgba(255,255,255,.35)" }}>{line.ts}</span>
            <span style={{ color: "#FFB429" }}>{line.agent}</span>
            <span style={{ color: line.color }}>{line.text}</span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div
        style={{
          padding: "12px 20px",
          borderTop: "1px solid color-mix(in oklab, var(--bg) 12%, #0B1A2E)",
          background: "rgba(255,255,255,.03)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 11,
        }}
      >
        <span className="mono" style={{ color: "rgba(255,255,255,.55)", letterSpacing: ".06em" }}>
          ↳ Streaming from 6 production deployments
        </span>
        <span className="mono" style={{ color: "var(--accent-2)", letterSpacing: ".06em" }}>
          ● live
        </span>
      </div>

      <style>{`
        @keyframes logIn {
          from { opacity: 0; transform: translateX(-4px); }
          to { opacity: .88; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}

/* ============================================================================
   VARIANT 3 — Reclaimed (Big Counter)
   A bold typographic spectacle.
   ============================================================================ */

function useTickingCounter(start, end, durationMs = 2000) {
  const [val, setVal] = React.useState(start);
  React.useEffect(() => {
    const startTime = performance.now();
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.floor(start + (end - start) * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, end, durationMs]);
  return val;
}

function ReclaimedPanel() {
  const hours = useTickingCounter(0, 127438, 2400);
  const dollars = useTickingCounter(0, 4280000, 2400);
  const [accent, setAccent] = React.useState(true);
  React.useEffect(() => {
    const t = setInterval(() => setAccent((a) => !a), 3000);
    return () => clearInterval(t);
  }, []);

  const breakdown = [
    { label: "Customer service", pct: 38, color: "var(--accent)" },
    { label: "Finance & invoicing", pct: 24, color: "var(--accent-2)" },
    { label: "Lead qualification", pct: 22, color: "#E94B22" },
    { label: "Data operations", pct: 16, color: "#FF8AC2" },
  ];

  return (
    <div
      style={{
        position: "relative",
        background: "linear-gradient(155deg, #FFE9D4 0%, #FFFAF1 45%, #FFF 100%)",
        color: "var(--ink)",
        borderRadius: 22,
        overflow: "hidden",
        boxShadow: "0 30px 80px -40px rgba(242, 107, 31, 0.35), 0 12px 28px -16px rgba(242,107,31,.18)",
        border: "1px solid var(--border)",
        height: 540,
        display: "flex",
        flexDirection: "column",
        padding: "32px 30px 26px",
      }}
    >
      <div aria-hidden style={{
        position: "absolute", top: -120, right: -120,
        width: 360, height: 360,
        background: "radial-gradient(circle, var(--accent) 0%, transparent 65%)",
        opacity: 0.25, pointerEvents: "none",
      }} />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{
            width: 8, height: 8, borderRadius: 99,
            background: "var(--accent)",
            animation: "pulse-dot 2s infinite ease-out",
            boxShadow: "0 0 0 4px color-mix(in oklab, var(--accent) 22%, transparent)",
          }} />
          <span className="mono" style={{ fontSize: 11, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--ink-3)" }}>
            Reclaimed · this quarter
          </span>
        </div>
        <span className="mono" style={{ fontSize: 10.5, color: "var(--ink-3)" }}>
          Q2 / 2026
        </span>
      </div>

      <div style={{ position: "relative" }}>
        <div
          className="display"
          style={{
            fontSize: "clamp(72px, 9vw, 132px)",
            lineHeight: 0.88,
            letterSpacing: "-0.04em",
            margin: 0,
            color: "var(--ink)",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {hours.toLocaleString()}
        </div>
        <div
          className="display"
          style={{
            fontSize: "clamp(20px, 2vw, 26px)",
            lineHeight: 1.2,
            marginTop: 8,
            color: "var(--ink-2)",
            fontStyle: "italic",
            maxWidth: "20ch",
          }}
        >
          hours of human work, <br />returned to your team.
        </div>
      </div>

      {/* Dollar pill */}
      <div
        style={{
          marginTop: 24,
          padding: "12px 16px",
          background: "var(--ink)",
          color: "var(--bg)",
          borderRadius: 14,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span className="mono" style={{ fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: "color-mix(in oklab, var(--bg) 65%, var(--ink))" }}>
          Equivalent saved
        </span>
        <span className="display" style={{ fontSize: 28, color: "var(--accent-2)", fontVariantNumeric: "tabular-nums" }}>
          ${(dollars / 1000).toFixed(0)}k
        </span>
      </div>

      {/* Breakdown bar */}
      <div style={{ marginTop: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
          <span className="mono" style={{ fontSize: 10.5, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--ink-3)" }}>
            Where the time came from
          </span>
        </div>
        <div
          style={{
            display: "flex",
            height: 10,
            borderRadius: 99,
            overflow: "hidden",
            border: "1px solid var(--border)",
            marginBottom: 14,
          }}
        >
          {breakdown.map((b, i) => (
            <div
              key={b.label}
              style={{
                width: `${b.pct}%`,
                background: b.color,
                animation: `barGrow .8s ${0.1 + i * 0.08}s both cubic-bezier(.2,.7,.2,1)`,
                transformOrigin: "left",
              }}
            />
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 14px" }}>
          {breakdown.map((b) => (
            <div key={b.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 8, height: 8, borderRadius: 2, background: b.color }} />
              <span style={{ fontSize: 12, color: "var(--ink-2)" }}>{b.label}</span>
              <span className="mono" style={{ fontSize: 11, color: "var(--ink-3)", marginLeft: "auto" }}>{b.pct}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   VARIANT 4 — Orchestration (Agent Network Graph)
   A live, distinctive view of how an agent thinks.
   ============================================================================ */

const FLOW_NODES = [
  { id: "input", label: "Customer", sub: "WhatsApp", x: 50, y: 70, kind: "input" },
  { id: "router", label: "Router", sub: "intent · LLM", x: 200, y: 70, kind: "core" },
  { id: "memory", label: "Memory", sub: "context", x: 350, y: 20, kind: "tool" },
  { id: "crm", label: "CRM", sub: "Salesforce", x: 350, y: 120, kind: "tool" },
  { id: "api", label: "Shipping API", sub: "live data", x: 350, y: 220, kind: "tool" },
  { id: "kb", label: "Knowledge", sub: "docs · vector", x: 200, y: 220, kind: "tool" },
  { id: "agent", label: "Agent", sub: "reason · plan", x: 200, y: 380, kind: "core" },
  { id: "out", label: "Response", sub: "channel-aware", x: 500, y: 380, kind: "output" },
];

const FLOW_EDGES = [
  ["input", "router"],
  ["router", "memory"],
  ["router", "crm"],
  ["router", "kb"],
  ["crm", "api"],
  ["memory", "agent"],
  ["crm", "agent"],
  ["api", "agent"],
  ["kb", "agent"],
  ["agent", "out"],
];

function nodeOf(id) { return FLOW_NODES.find((n) => n.id === id); }

function OrchestrationPanel() {
  const [tick, setTick] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setTick((x) => x + 1), 60);
    return () => clearInterval(t);
  }, []);

  return (
    <div
      style={{
        position: "relative",
        background: "linear-gradient(160deg, #0B1A2E 0%, #14253F 100%)",
        color: "var(--bg)",
        borderRadius: 22,
        overflow: "hidden",
        boxShadow: "0 30px 80px -40px rgba(11, 26, 46, 0.5), 0 12px 28px -16px rgba(11,26,46,.25)",
        border: "1px solid color-mix(in oklab, var(--bg) 12%, #0B1A2E)",
        height: 540,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "16px 20px",
          borderBottom: "1px solid rgba(255,255,255,.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{
            width: 8, height: 8, borderRadius: 99,
            background: "var(--accent)",
            animation: "pulse-dot 2s infinite ease-out",
            boxShadow: "0 0 0 4px color-mix(in oklab, var(--accent) 25%, transparent)",
          }} />
          <span className="mono" style={{ fontSize: 11, letterSpacing: ".14em", textTransform: "uppercase", color: "rgba(255,255,255,.75)" }}>
            Agent orchestration · live
          </span>
        </div>
        <span className="mono" style={{ fontSize: 10.5, color: "rgba(255,255,255,.55)" }}>
          trace · ticket #4291
        </span>
      </div>

      {/* SVG canvas */}
      <div style={{ flex: 1, position: "relative", padding: 14 }}>
        <svg viewBox="0 0 600 440" width="100%" height="100%" style={{ display: "block" }}>
          <defs>
            <radialGradient id="node-core" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFB429" />
              <stop offset="100%" stopColor="#F26B1F" />
            </radialGradient>
            <linearGradient id="edge-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(255,180,41,0.6)" />
              <stop offset="100%" stopColor="rgba(242,107,31,0.6)" />
            </linearGradient>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Edges */}
          {FLOW_EDGES.map(([a, b], i) => {
            const na = nodeOf(a); const nb = nodeOf(b);
            return (
              <g key={`e-${a}-${b}`}>
                <line
                  x1={na.x} y1={na.y} x2={nb.x} y2={nb.y}
                  stroke="rgba(255,255,255,.12)"
                  strokeWidth="1.2"
                  strokeDasharray="3 4"
                />
              </g>
            );
          })}

          {/* Animated packets */}
          {FLOW_EDGES.map(([a, b], i) => {
            const na = nodeOf(a); const nb = nodeOf(b);
            // each edge has its own phase based on index
            const phase = ((tick / 36) + i * 0.13) % 1;
            const x = na.x + (nb.x - na.x) * phase;
            const y = na.y + (nb.y - na.y) * phase;
            return (
              <circle
                key={`p-${i}`}
                cx={x} cy={y} r="2.5"
                fill="#FFB429"
                opacity={Math.sin(phase * Math.PI)}
                filter="url(#glow)"
              />
            );
          })}

          {/* Nodes */}
          {FLOW_NODES.map((n) => {
            const isCore = n.kind === "core";
            const isInput = n.kind === "input";
            const isOutput = n.kind === "output";
            const fill = isCore ? "url(#node-core)" : isInput ? "#7CE38B" : isOutput ? "var(--accent)" : "rgba(255,255,255,.08)";
            const stroke = isCore || isInput || isOutput ? "transparent" : "rgba(255,255,255,.18)";
            const r = isCore ? 22 : 16;
            return (
              <g key={n.id}>
                {(isCore) && (
                  <circle
                    cx={n.x} cy={n.y} r={r + 8}
                    fill="rgba(242,107,31,0.18)"
                    style={{ animation: "ringPulse 2.5s ease-in-out infinite" }}
                  />
                )}
                <circle
                  cx={n.x} cy={n.y} r={r}
                  fill={fill} stroke={stroke} strokeWidth="1"
                  filter={isCore ? "url(#glow)" : undefined}
                />
                <text
                  x={n.x} y={n.y + r + 16}
                  textAnchor="middle"
                  fontFamily="var(--font-mono)"
                  fontSize="10.5"
                  fill="rgba(255,255,255,.9)"
                  style={{ letterSpacing: ".06em" }}
                >
                  {n.label}
                </text>
                <text
                  x={n.x} y={n.y + r + 30}
                  textAnchor="middle"
                  fontFamily="var(--font-mono)"
                  fontSize="9"
                  fill="rgba(255,255,255,.45)"
                >
                  {n.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Footer */}
      <div
        style={{
          padding: "12px 20px",
          borderTop: "1px solid rgba(255,255,255,.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 11,
        }}
      >
        <span className="mono" style={{ color: "rgba(255,255,255,.65)", letterSpacing: ".06em" }}>
          ↳ 10 tool calls · 1.2s · resolved
        </span>
        <span className="mono" style={{ color: "var(--accent-2)", letterSpacing: ".06em" }}>
          ● tracing
        </span>
      </div>

      <style>{`
        @keyframes ringPulse {
          0%, 100% { opacity: .35; transform-box: fill-box; }
          50% { opacity: .6; }
        }
      `}</style>
    </div>
  );
}

/* ============================================================================
   CAROUSEL — cycles all four variants with fade transition + indicators
   ============================================================================ */

const CAROUSEL_PANELS = [
  { id: "ops", label: "Live Ops", sub: "real-time agent feed", component: () => <OpsTerminal /> },
  { id: "reclaimed", label: "Reclaimed", sub: "hours your team got back", component: () => <ReclaimedPanel /> },
  { id: "graph", label: "Orchestration", sub: "how an agent thinks", component: () => <OrchestrationPanel /> },
  { id: "index", label: "Index", sub: "automation, in numbers", component: () => <AutomationPanel /> },
];

function HeroCarousel({ intervalMs = 7000 }) {
  const [idx, setIdx] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % CAROUSEL_PANELS.length), intervalMs);
    return () => clearInterval(t);
  }, [paused, intervalMs]);

  const current = CAROUSEL_PANELS[idx];

  return (
    <div
      style={{ position: "relative" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        key={current.id}
        style={{ animation: "carouselSwap .5s ease-out both" }}
      >
        {current.component()}
      </div>

      {/* Indicators */}
      <div
        style={{
          marginTop: 20,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          {CAROUSEL_PANELS.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setIdx(i)}
              aria-label={`Show ${p.label}`}
              style={{
                all: "unset",
                cursor: "pointer",
                padding: "8px 12px",
                borderRadius: 99,
                fontFamily: "var(--font-mono)",
                fontSize: 10.5,
                letterSpacing: ".08em",
                textTransform: "uppercase",
                background: i === idx ? "var(--ink)" : "transparent",
                color: i === idx ? "var(--bg)" : "var(--ink-3)",
                border: `1px solid ${i === idx ? "var(--ink)" : "var(--border-2)"}`,
                transition: "all .25s ease",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span
                style={{
                  width: 6, height: 6, borderRadius: 99,
                  background: i === idx ? "var(--accent-2)" : "var(--border-2)",
                  transition: "background .25s ease",
                }}
              />
              {p.label}
            </button>
          ))}
        </div>

        <div className="mono" style={{ fontSize: 10.5, color: "var(--ink-3)", letterSpacing: ".08em", textTransform: "uppercase", display: "flex", alignItems: "center", gap: 8 }}>
          <span>{String(idx + 1).padStart(2, "0")} / {String(CAROUSEL_PANELS.length).padStart(2, "0")}</span>
          <span style={{ width: 1, height: 12, background: "var(--border-2)" }} />
          <span>{paused ? "paused" : "auto · 7s"}</span>
        </div>
      </div>

      {/* Progress bar */}
      <div
        style={{
          marginTop: 10,
          height: 2,
          background: "var(--border)",
          borderRadius: 99,
          overflow: "hidden",
        }}
      >
        <div
          key={`${idx}-${paused}`}
          style={{
            height: "100%",
            background: "var(--accent)",
            transformOrigin: "left",
            animation: paused ? "none" : `progressFill ${intervalMs}ms linear forwards`,
            width: "100%",
          }}
        />
      </div>

      <style>{`
        @keyframes carouselSwap {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes progressFill {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>
    </div>
  );
}

Object.assign(window, { OpsTerminal, ReclaimedPanel, OrchestrationPanel, HeroCarousel });
