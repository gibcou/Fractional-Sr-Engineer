"use client";

export default function CTA() {
  return (
    <section
      id="cta"
      style={{ padding: "100px 0", borderTop: "1px solid var(--border)" }}
    >
      <div className="wrap">
        <div className="inner reveal">

          {/* Left — the close */}
          <div>
            <span className="eyebrow">// one slot. august 2026.</span>
            <h2>
              Stop waiting for the
              <br />
              right engineer to apply.
            </h2>
            <p>
              The intro call is 30 minutes. You describe what&apos;s broken or
              slow. I tell you exactly what I&apos;d do and whether I&apos;m the
              right person to do it. If it&apos;s not a fit, I&apos;ll tell you
              that too.
            </p>
            <p className="p2">
              No pitch. No deck. No pressure. Just an honest conversation about
              whether your team moves faster with me on it.
            </p>

            <div className="actions">
              <a
                href="mailto:gibcoutley@gmail.com?subject=Fractional%20retainer%20%E2%80%94%20August%20slot"
                className="btn-primary"
              >
                Email to claim the August slot →
              </a>
            </div>

            <div className="urgency">
              <span className="pulse-dot" />
              <span>
                1 slot remaining for August. After that, next availability is September.
              </span>
            </div>
          </div>

          {/* Right — contact block */}
          <div className="contact-block">
            <div className="contact-card">
              <div className="contact-row">
                <span className="clabel">email</span>
                <a href="mailto:gibcoutley@gmail.com" className="cval cval-link">
                  gibcoutley@gmail.com
                </a>
              </div>
              <div className="contact-row">
                <span className="clabel">phone</span>
                <span className="cval">(406) 850-7505</span>
              </div>
              <div className="contact-row">
                <span className="clabel">location</span>
                <span className="cval">Bozeman, MT</span>
              </div>
              <div className="contact-row">
                <span className="clabel">work mode</span>
                <span className="cval cval-green">Remote · Async-first</span>
              </div>
              <div className="contact-row">
                <span className="clabel">response time</span>
                <span className="cval">Within 1 business day</span>
              </div>
            </div>
            <div className="reassurance">
              You reach out. I reply within a day with 2–3 times that work.
              We talk for 30 minutes. You decide with zero pressure.
            </div>
          </div>

        </div>
      </div>

      <style jsx>{`
        .wrap { max-width: 1080px; margin: 0 auto; padding: 0 48px; }
        @media (max-width: 768px) { .wrap { padding: 0 24px; } }
        .inner {
          display: grid;
          grid-template-columns: 1fr 340px;
          gap: 80px;
          align-items: start;
        }
        @media (max-width: 860px) { .inner { grid-template-columns: 1fr; gap: 48px; } }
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
          font-size: clamp(30px, 4vw, 48px);
          font-weight: 800;
          color: var(--text);
          line-height: 1.08;
          margin-bottom: 20px;
        }
        p { font-size: 16px; color: var(--text-mid); line-height: 1.7; max-width: 48ch; }
        .p2 { margin-top: 14px; }
        .actions { margin-top: 36px; }
        .btn-primary {
          font-family: var(--font-jetbrains), monospace;
          font-size: 13px;
          font-weight: 600;
          padding: 16px 28px;
          border-radius: 6px;
          background: var(--green);
          color: #080A0F;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          transition: all 0.2s ease;
        }
        .btn-primary:hover {
          background: #00ffb3;
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(0,229,160,0.28);
        }
        .urgency {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-top: 18px;
          font-family: var(--font-jetbrains), monospace;
          font-size: 12px;
          color: var(--text-soft);
        }
        .pulse-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: var(--green);
          display: inline-block;
          flex-shrink: 0;
          animation: pulse-ring 2.4s ease-in-out infinite;
        }
        .contact-card {
          background: var(--surface);
          border: 1px solid var(--border-bright);
          border-radius: 12px;
          overflow: hidden;
        }
        .contact-row {
          display: flex;
          flex-direction: column;
          gap: 3px;
          padding: 16px 22px;
          border-bottom: 1px solid var(--border);
        }
        .contact-row:last-child { border-bottom: none; }
        .clabel {
          font-family: var(--font-jetbrains), monospace;
          font-size: 10px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--text-soft);
        }
        .cval {
          font-family: var(--font-jetbrains), monospace;
          font-size: 13px;
          color: var(--text-mid);
        }
        .cval-link {
          font-family: var(--font-jetbrains), monospace;
          font-size: 13px;
          color: var(--green);
          text-decoration: none;
          transition: opacity 0.2s;
        }
        .cval-link:hover { opacity: 0.7; }
        .cval-green { color: var(--green); }
        .reassurance {
          margin-top: 14px;
          font-size: 13px;
          color: var(--text-soft);
          line-height: 1.65;
          padding: 16px 20px;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 8px;
          font-style: italic;
        }
      `}</style>
    </section>
  );
}
