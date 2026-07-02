"use client";
const steps = [
  {
    num: "STEP 01",
    title: "Intro Call",
    desc: "30 minutes. You describe what's slowing you down. I tell you honestly whether fractional is the right fit — and if it isn't, I'll say so.",
  },
  {
    num: "STEP 02",
    title: "Scoped Retainer",
    desc: "We agree on hours per week and focus areas. Fixed monthly rate, no surprise invoices, no scope creep. You know exactly what you're getting.",
  },
  {
    num: "STEP 03",
    title: "Weekly Delivery",
    desc: "One 30-min sync, async updates in Slack or Linear the rest of the week. You always know what shipped and what's next.",
  },
];

export default function Process() {
  return (
    <section style={{ padding: "100px 0", borderTop: "1px solid var(--border)" }}>
      <div className="wrap">
        <span className="eyebrow">// process</span>
        <h2 style={{ fontFamily: "var(--font-syne), sans-serif", fontSize: "clamp(24px, 3vw, 34px)", fontWeight: 800 }}>
          How it works.
        </h2>

        <div className="steps reveal">
          {steps.map((s) => (
            <div key={s.num} className="step">
              <div className="step-num">{s.num}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .wrap { max-width: 1080px; margin: 0 auto; padding: 0 48px; }
        @media (max-width: 768px) { .wrap { padding: 0 24px; } }
        .eyebrow {
          font-family: var(--font-jetbrains), monospace;
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--green);
          margin-bottom: 20px;
          display: block;
        }
        .steps {
          margin-top: 56px;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
        }
        @media (max-width: 800px) { .steps { grid-template-columns: 1fr; gap: 24px; } }
        .step {
          padding: 32px;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;
        }
        .step-num {
          font-family: var(--font-jetbrains), monospace;
          font-size: 11px;
          color: var(--green);
          letter-spacing: 0.1em;
          margin-bottom: 16px;
        }
        h3 {
          font-family: var(--font-syne), sans-serif;
          font-size: 18px;
          font-weight: 700;
          margin-bottom: 10px;
          color: var(--text);
        }
        p {
          font-size: 14px;
          color: var(--text-soft);
          line-height: 1.65;
        }
      `}</style>
    </section>
  );
}
