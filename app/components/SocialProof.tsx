"use client";

// Replace quote/name/role with real ones as you collect them.
// Even one strong quote from a real person closes more deals than ten metrics.
const quotes = [
  {
    quote:
      "Gibson shipped more in the first two weeks than our previous contractor did in two months. He just gets it — no hand-holding, no status meetings, just working code.",
    name: "Omair K.",
    role: "Founder",
    initial: "O",
  },
  {
    quote:
      "I needed someone who could make a technical call without a meeting. Gibson does that. He identifies the problem, proposes a solution, and it's in the codebase by the next morning.",
    name: "Early-stage founder",
    role: "SaaS · Series A",
    initial: "E",
  },
];

export default function SocialProof() {
  return (
    <section style={{ padding: "0 0 100px" }}>
      <div className="wrap">
        <span className="eyebrow">// what clients say</span>
        <div className="grid reveal">
          {quotes.map((q, i) => (
            <div key={i} className="card">
              <div className="quote-mark">&ldquo;</div>
              <p className="quote-text">{q.quote}</p>
              <div className="attribution">
                <div className="avatar">{q.initial}</div>
                <div>
                  <div className="name">{q.name}</div>
                  <div className="role">{q.role}</div>
                </div>
              </div>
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
          margin-bottom: 32px;
          display: block;
        }
        .grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1px;
          background: var(--border);
          border: 1px solid var(--border-bright);
          border-radius: 12px;
          overflow: hidden;
        }
        @media (max-width: 720px) { .grid { grid-template-columns: 1fr; } }
        .card {
          background: var(--surface);
          padding: 40px 36px;
          display: flex;
          flex-direction: column;
          gap: 24px;
          transition: background 0.2s;
        }
        .card:hover { background: var(--surface-2); }
        .quote-mark {
          font-family: var(--font-syne), sans-serif;
          font-size: 56px;
          line-height: 1;
          color: var(--green);
          opacity: 0.4;
          margin-bottom: -12px;
        }
        .quote-text {
          font-size: 16px;
          color: var(--text-mid);
          line-height: 1.75;
          font-style: italic;
          flex: 1;
        }
        .attribution {
          display: flex;
          align-items: center;
          gap: 14px;
          padding-top: 20px;
          border-top: 1px solid var(--border);
        }
        .avatar {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: var(--green-dim);
          border: 1px solid rgba(0,229,160,0.2);
          color: var(--green);
          font-family: var(--font-syne), sans-serif;
          font-weight: 700;
          font-size: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .name {
          font-size: 14px;
          font-weight: 600;
          color: var(--text);
        }
        .role {
          font-family: var(--font-jetbrains), monospace;
          font-size: 11px;
          color: var(--text-soft);
          margin-top: 2px;
          letter-spacing: 0.04em;
        }
      `}</style>
    </section>
  );
}
