"use client";

// Each stat needs a source line — makes it feel like a receipt, not a claim
const stats = [
  {
    num: "14",
    unit: "days",
    label: "First delivery to production",
    context: "ctpvfx.com — kickoff to live site",
  },
  {
    num: "50%",
    unit: "",
    label: "Load time reduction",
    context: "Performance audit + code splitting pass",
  },
  {
    num: "40%",
    unit: "",
    label: "Dev time saved",
    context: "Reusable TypeScript component library",
  },
  {
    num: "98%",
    unit: "",
    label: "AI feature accuracy in production",
    context: "Skinstric — OpenAI Vision pipeline",
  },
];

export default function Proof() {
  return (
    <section style={{ padding: "0 0 100px" }}>
      <div className="wrap">
        <div className="grid reveal">
          {stats.map((s) => (
            <div key={s.label} className="cell">
              <div className="num">
                {s.num}
                {s.unit && <span className="unit">{s.unit}</span>}
              </div>
              <div className="label">{s.label}</div>
              <div className="context">{s.context}</div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .wrap { max-width: 1080px; margin: 0 auto; padding: 0 48px; }
        @media (max-width: 768px) { .wrap { padding: 0 24px; } }
        .grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1px;
          background: var(--border);
          border: 1px solid var(--border-bright);
          border-radius: 12px;
          overflow: hidden;
        }
        @media (max-width: 800px) { .grid { grid-template-columns: repeat(2, 1fr); } }
        .cell {
          background: var(--surface);
          padding: 32px 28px;
          transition: background 0.2s;
        }
        .cell:hover { background: var(--surface-2); }
        .num {
          font-family: var(--font-syne), sans-serif;
          font-size: 42px;
          font-weight: 800;
          color: var(--green);
          line-height: 1;
        }
        .unit {
          font-size: 22px;
          margin-left: 3px;
          color: var(--green);
        }
        .label {
          margin-top: 10px;
          font-size: 14px;
          color: var(--text);
          font-weight: 500;
          line-height: 1.4;
        }
        .context {
          margin-top: 6px;
          font-family: var(--font-jetbrains), monospace;
          font-size: 11px;
          color: var(--text-soft);
          line-height: 1.5;
          letter-spacing: 0.02em;
        }
      `}</style>
    </section>
  );
}
