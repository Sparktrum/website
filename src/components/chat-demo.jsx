// Agentic Dialog scripted chat demo (used on the home Products section and /products/agentic-dialog/)

import React, { useState, useEffect, useRef } from "react";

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
          <span>chat</span><span>voice</span><span>sms</span><span style={{ color: "var(--accent-ink)" }}>● whatsapp</span>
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
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeUp { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%, 100% { opacity: .3; transform: translateY(0); } 50% { opacity: 1; transform: translateY(-2px); } }
      ` }} />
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

export { ChatDemo };
