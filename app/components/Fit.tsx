"use client";

export default function Fit() {
  const goodFit = [
    { bold: "You're actively shipping", rest: " — not in planning, not fundraising. You have a codebase and a backlog." },
    { bold: "You need decisions, not just execution", rest: " — someone who can own architecture, not just close tickets." },
    { bold: "You're a founder or CTO", rest: " who's personally feeling the engineering bottleneck right now." },
    { bold: "You want to move faster", rest: " without a 3-month hiring cycle, recruiter fees, and onboarding drag." },
    { bold: "You value outcomes over hours", rest: " — success is what shipped, not when I logged on." },
  ];

  const notFit = [
    { bold: "You need 40 hours a week", rest: " — that's a full-time hire. I'm 10–15 hrs, used precisely." },
    { bold: "You don't have a codebase yet", rest: " — if you're pre-technical, you need a CTO, not a fractional." },
    { bold: "You want to manage tasks daily", rest: " — I work async and deliver weekly. Micromanagement kills this model." },
    { bold: "Price is the primary filter", rest: " — if you're shopping for cheapest, I'm not it." },
    { bold: "You need a generalist agency", rest: " — I'm one engineer, senior-level, deeply embedded. Not a team." },
  ];

  return (
    <section style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", padding: "100px 0" }}>
      <div className="wrap">
        <span className="eyebrow">// is this a fit?</span>
        <h2>
          I work with a small number of teams.
          <br />
          <span className="green">Here&apos;s how to know if you&apos;re one of them.</span>
        </h2>

        <div className="grid">
          <div className="col">
            <div className="col-head">
              <span className="col-label">This works</span>
              <span className="badge good">✓ good fit</span>
            </div>
            <ul className="list">
              {goodFit.map((item, i) => (
                <li key={i}>
                  <span className="arrow">→</span>
                  <span><strong>{item.bold}</strong>{item.rest}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="col col-right">
            <div className="col-head">
              <span className="col-label">This doesn&apos;t</span>
              <span className="badge bad">✕ not a fit</span>
            </div>
            <ul className="list">
              {notFit.map((item, i) => (
                <li key={i}>
                  <span className="dash">—</span>
                  <span><strong>{item.bold}</strong>{item.rest}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="hook reveal">
          <p>
            If the left column sounds like your team, the intro call is 30 minutes and there&apos;s no pitch.
            You describe what&apos;s slowing you down. I tell you honestly if I can fix it.
          </p>
          <a href="#cta" className="link">Schedule the call →</a>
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
          margin-bottom: 56px;
          line-height: 1.15;
          color: var(--text);
        }
        .green { color: var(--green); }
        .grid { display: grid; grid-template-columns: 1fr 1fr; }
        @media (max-width: 800px) { .grid { grid-template-columns: 1fr; } }
        .col { padding: 48px 0; }
        .col:first-child { padding-right: 56px; border-right: 1px solid var(--border); }
        .col-right { padding-left: 56px; }
        @media (max-width: 800px) {
          .col:first-child { padding-right: 0; border-right: none; border-bottom: 1px solid var(--border); padding-bottom: 40px; }
          .col-right { padding-left: 0; padding-top: 40px; }
        }
        .col-head { display: flex; align-items: center; gap: 10px; margin-bottom: 28px; flex-wrap: wrap; }
        .col-label { font-family: var(--font-syne), sans-serif; font-size: 16px; font-weight: 700; color: var(--text); }
        .badge { font-family: var(--font-jetbrains), monospace; font-size: 11px; padding: 3px 9px; border-radius: 4px; font-weight: 500; }
        .good { background: var(--green-dim); color: var(--green); border: 1px solid rgba(0,229,160,0.2); }
        .bad { background: rgba(255,91,91,0.08); color: var(--red); border: 1px solid rgba(255,91,91,0.2); }
        .list { list-style: none; display: flex; flex-direction: column; gap: 16px; }
        .list li { display: flex; gap: 12px; font-size: 15px; color: var(--text-mid); line-height: 1.55; }
        .list li strong { color: var(--text); font-weight: 500; }
        .arrow { color: var(--green); flex-shrink: 0; font-weight: 600; margin-top: 1px; }
        .dash { color: var(--text-soft); flex-shrink: 0; margin-top: 1px; }
        .hook {
          margin-top: 56px;
          padding: 32px 36px;
          background: var(--surface);
          border: 1px solid var(--border-bright);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 32px;
          flex-wrap: wrap;
        }
        .hook p { font-size: 15px; color: var(--text-mid); max-width: 54ch; line-height: 1.65; }
        .link {
          font-family: var(--font-jetbrains), monospace;
          font-size: 13px;
          font-weight: 600;
          color: var(--green);
          text-decoration: none;
          white-space: nowrap;
          transition: opacity 0.2s;
        }
        .link:hover { opacity: 0.7; }
      `}</style>
    </section>
  );
}
