"use client";

export default function Hero() {
  return (
    <section
      style={{
        padding: "200px 0 140px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* radial glow */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: -200,
          left: "50%",
          transform: "translateX(-50%)",
          width: 900,
          height: 600,
          background:
            "radial-gradient(ellipse at center, rgba(0,229,160,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="wrap">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 440px", gap: 80, alignItems: "center" }} className="hero-grid">

          {/* LEFT */}
          <div>
            <div className="hero-tag">
              <span style={{ fontSize: 8 }}>●</span>
              Fractional Senior Engineer · Available Aug 2026
            </div>

            {/* Hook: lead with their pain, not your title */}
            <h1>
              Your engineers are
              <br />
              <span className="green">underwater.</span>
              <br />
              I fix that.
            </h1>

            <p className="sub">
              I drop into early-stage teams as a senior fullstack and AI engineer
              for <strong>10–15 hours a week</strong> — unblocking your roadmap,
              shipping features, and making technical decisions your team
              can&apos;t afford to stall on. No hiring process. No equity.
              No full-time overhead.
            </p>

            {/* Micro proof line before the CTA */}
            <div className="micro-proof">
              <span className="mp-item">✓ Deployed AI products to production</span>
              <span className="mp-item">✓ 14-day first delivery</span>
              <span className="mp-item">✓ No long-term contract</span>
            </div>

            <div className="actions">
              <a href="#cta" className="btn-primary">
                Check August availability →
              </a>
              <a href="#case" className="btn-ghost">
                See what I&apos;ve shipped
              </a>
            </div>
          </div>

          {/* RIGHT — terminal */}
          <div className="reveal terminal-card">
            <div className="term-bar">
              <span className="dot-r" />
              <span className="dot-y" />
              <span className="dot-g" />
              <span className="term-file">retainer.config.ts</span>
            </div>
            <div className="term-body">
              <span className="c">// what lands in your codebase</span>
              <br />
              <span className="k">const</span>{" "}
              <span className="fn">retainer</span> = &#123;
              <br />
              &nbsp;&nbsp;role: <span className="s">&apos;Fractional Sr. Engineer&apos;</span>,
              <br />
              &nbsp;&nbsp;hours: <span className="s">&apos;10–15 / week&apos;</span>,
              <br />
              &nbsp;&nbsp;firstDelivery: <span className="s">&apos;within 14 days&apos;</span>,
              <br />
              &nbsp;&nbsp;stack: [
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;<span className="s">&apos;Next.js&apos;</span>,{" "}
              <span className="s">&apos;TypeScript&apos;</span>,
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;<span className="s">&apos;OpenAI&apos;</span>,{" "}
              <span className="s">&apos;Postgres&apos;</span>,
              <br />
              &nbsp;&nbsp;],
              <br />
              &nbsp;&nbsp;contract: <span className="s">&apos;month-to-month&apos;</span>,
              <br />
              &nbsp;&nbsp;slotsLeft: <span className="num">1</span>,<span className="c"> // Aug</span>
              <br />
              &#125;<span className="caret" />
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .wrap { max-width: 1080px; margin: 0 auto; padding: 0 48px; }
        @media (max-width: 960px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
        @media (max-width: 768px) { .wrap { padding: 0 24px; } }

        .hero-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-jetbrains), monospace;
          font-size: 12px;
          color: var(--green);
          background: var(--green-dim);
          border: 1px solid rgba(0,229,160,0.2);
          border-radius: 100px;
          padding: 6px 14px;
          margin-bottom: 28px;
        }

        h1 {
          font-family: var(--font-syne), sans-serif;
          font-size: clamp(38px, 5vw, 64px);
          font-weight: 800;
          color: var(--text);
          line-height: 1.05;
        }
        .green { color: var(--green); }

        .sub {
          margin-top: 24px;
          font-size: 18px;
          color: var(--text-mid);
          max-width: 48ch;
          line-height: 1.65;
        }
        .sub strong { color: var(--text); font-weight: 500; }

        .micro-proof {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 24px;
        }
        .mp-item {
          font-family: var(--font-jetbrains), monospace;
          font-size: 11px;
          color: var(--text-soft);
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 4px;
          padding: 5px 10px;
          letter-spacing: 0.02em;
        }

        .actions {
          margin-top: 36px;
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }
        .btn-primary {
          font-family: var(--font-jetbrains), monospace;
          font-size: 13px;
          font-weight: 600;
          padding: 15px 26px;
          border-radius: 6px;
          background: var(--green);
          color: #080A0F;
          transition: all 0.2s ease;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
        }
        .btn-primary:hover {
          background: #00ffb3;
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(0,229,160,0.28);
        }
        .btn-ghost {
          font-family: var(--font-jetbrains), monospace;
          font-size: 13px;
          font-weight: 500;
          padding: 15px 24px;
          border-radius: 6px;
          background: transparent;
          color: var(--text-mid);
          border: 1px solid var(--border-bright);
          transition: all 0.2s ease;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
        }
        .btn-ghost:hover {
          background: var(--surface);
          color: var(--text);
        }

        .terminal-card {
          background: var(--surface);
          border: 1px solid var(--border-bright);
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 24px 64px rgba(0,0,0,0.5);
        }
        .term-bar {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 13px 18px;
          background: var(--surface-2);
          border-bottom: 1px solid var(--border);
        }
        .dot-r, .dot-y, .dot-g {
          width: 11px; height: 11px; border-radius: 50%;
          display: inline-block;
        }
        .dot-r { background: #FF5F56; }
        .dot-y { background: #FFBD2E; }
        .dot-g { background: #27C93F; }
        .term-file {
          margin-left: 8px;
          font-family: var(--font-jetbrains), monospace;
          font-size: 12px;
          color: var(--text-soft);
        }
        .term-body {
          padding: 24px 22px 28px;
          font-family: var(--font-jetbrains), monospace;
          font-size: 13px;
          line-height: 2;
          color: #8B96A8;
        }
        .c   { color: #4A5568; }
        .k   { color: #C084FC; }
        .s   { color: var(--green); }
        .fn  { color: #60A5FA; }
        .num { color: var(--amber); }
        .caret {
          display: inline-block;
          width: 8px; height: 15px;
          background: var(--green);
          vertical-align: middle;
          border-radius: 1px;
          animation: blink 1.05s steps(1) infinite;
        }
        @media (prefers-reduced-motion: reduce) { .caret { animation: none; } }
      `}</style>
    </section>
  );
}
