"use client";

const includes = [
  "Feature builds shipped directly in your codebase",
  "AI integration — OpenAI, Vision API, LLM pipelines",
  "Performance audits with measurable, documented results",
  "CI/CD setup and deployment pipeline work",
  "Weekly 30-min sync — you always know what shipped",
  "Async updates in Slack or Linear every week",
  "Architecture review and senior code audit",
  "Cancel or rescope monthly — zero penalties",
];

export default function Pricing() {
  return (
    <section id="pricing" style={{ padding: "100px 0", borderTop: "1px solid var(--border)" }}>
      <div className="wrap">
        <span className="eyebrow">// investment</span>
        <h2>Less than a junior hire.<br />Senior output from day one.</h2>

        {/* The anchor — this is the most important copy on the page */}
        <div className="anchor-block reveal">
          <div className="anchor-row">
            <div className="anchor-item bad">
              <div className="anchor-label">Full-time senior engineer</div>
              <div className="anchor-num">$180k<span>/yr</span></div>
              <div className="anchor-sub">+ benefits, equity, recruiting fees, 3-month ramp</div>
            </div>
            <div className="anchor-divider">vs</div>
            <div className="anchor-item good">
              <div className="anchor-label">Gibson — fractional retainer</div>
              <div className="anchor-num">$4–7k<span>/mo</span></div>
              <div className="anchor-sub">Month-to-month. Starts shipping week one. No ramp.</div>
            </div>
          </div>
        </div>

        <div className="card reveal">
          <div className="card-top">
            <div>
              <div className="amount">$4,000–$7,000 <span className="period">/ month</span></div>
              <div className="note">10–15 hrs/week · month-to-month · 1 slot remaining for August</div>
            </div>
            <a href="#cta" className="btn">Claim the August slot →</a>
          </div>
          <div className="includes">
            {includes.map((item) => (
              <div key={item} className="inc-item">{item}</div>
            ))}
          </div>
          <div className="card-footer">
            <span className="pulse-dot" />
            <span>1 retainer slot open for August 2026. Once it fills, the next availability is September.</span>
          </div>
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
        h2 {
          font-family: var(--font-syne), sans-serif;
          font-size: clamp(24px, 3vw, 36px);
          font-weight: 800;
          color: var(--text);
          margin-bottom: 48px;
          line-height: 1.15;
        }

        /* Anchor comparison block */
        .anchor-block { margin-bottom: 40px; }
        .anchor-row {
          display: flex;
          align-items: center;
          gap: 0;
          background: var(--surface);
          border: 1px solid var(--border-bright);
          border-radius: 12px;
          overflow: hidden;
        }
        @media (max-width: 640px) { .anchor-row { flex-direction: column; } }
        .anchor-item { flex: 1; padding: 32px 36px; }
        .anchor-item.bad { background: rgba(255,91,91,0.04); border-right: 1px solid var(--border); }
        .anchor-item.good { background: var(--green-dim); }
        @media (max-width: 640px) {
          .anchor-item.bad { border-right: none; border-bottom: 1px solid var(--border); }
        }
        .anchor-divider {
          font-family: var(--font-jetbrains), monospace;
          font-size: 12px;
          color: var(--text-soft);
          padding: 0 20px;
          flex-shrink: 0;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        @media (max-width: 640px) { .anchor-divider { padding: 16px 0; text-align: center; } }
        .anchor-label {
          font-family: var(--font-jetbrains), monospace;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-soft);
          margin-bottom: 10px;
        }
        .anchor-num {
          font-family: var(--font-syne), sans-serif;
          font-size: 36px;
          font-weight: 800;
          line-height: 1;
          color: var(--text);
        }
        .anchor-item.good .anchor-num { color: var(--green); }
        .anchor-num span { font-size: 16px; font-weight: 400; color: var(--text-soft); margin-left: 3px; }
        .anchor-sub { margin-top: 8px; font-size: 13px; color: var(--text-soft); line-height: 1.5; }

        /* Main card */
        .card {
          background: var(--surface);
          border: 1px solid var(--border-bright);
          border-radius: 16px;
          overflow: hidden;
        }
        .card-top {
          padding: 44px 48px;
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 32px;
          align-items: center;
          border-bottom: 1px solid var(--border);
        }
        @media (max-width: 640px) { .card-top { grid-template-columns: 1fr; padding: 28px; } }
        .amount {
          font-family: var(--font-syne), sans-serif;
          font-size: 48px;
          font-weight: 800;
          line-height: 1;
          color: var(--text);
        }
        .period {
          font-family: var(--font-jetbrains), monospace;
          font-size: 15px;
          color: var(--text-soft);
          font-weight: 400;
        }
        .note { margin-top: 10px; font-size: 13px; color: var(--text-soft); }
        .btn {
          font-family: var(--font-jetbrains), monospace;
          font-size: 13px;
          font-weight: 600;
          padding: 15px 26px;
          border-radius: 6px;
          background: var(--green);
          color: #080A0F;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          transition: all 0.2s ease;
          white-space: nowrap;
        }
        .btn:hover {
          background: #00ffb3;
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(0,229,160,0.28);
        }
        .includes {
          padding: 36px 48px;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 14px;
          border-bottom: 1px solid var(--border);
        }
        @media (max-width: 640px) { .includes { grid-template-columns: 1fr; padding: 24px 28px; } }
        .inc-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 14px;
          color: var(--text-mid);
          line-height: 1.5;
        }
        .inc-item::before { content: '✓'; color: var(--green); font-weight: 700; flex-shrink: 0; margin-top: 2px; }
        .card-footer {
          padding: 18px 48px;
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: var(--font-jetbrains), monospace;
          font-size: 12px;
          color: var(--text-soft);
          letter-spacing: 0.02em;
        }
        @media (max-width: 640px) { .card-footer { padding: 18px 28px; } }
        .pulse-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: var(--green);
          display: inline-block;
          flex-shrink: 0;
          animation: pulse-ring 2.4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
