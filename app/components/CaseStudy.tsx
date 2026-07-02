"use client";
import { useState } from "react";

const cases = [
  {
    id: "skinstric",
    label: "Skinstric AI",
    sub: "Next.js 14 · TypeScript · OpenAI Vision · GraphQL · Stripe · Firebase",
    tags: ["AI/ML", "Full-stack", "Payments", "Accessibility"],
    period: "Nov 2024 – Apr 2025",
    rows: [
      {
        label: "PROBLEM",
        text: "Skinstric needed an AI-powered skin analysis platform users would actually trust — not a prototype, a real product with real accuracy that people pay for and come back to.",
      },
      {
        label: "BUILT",
        text: "Built the full platform on Next.js 14, React, and TypeScript. Integrated OpenAI Vision API and LLM APIs for the core analysis engine. Wired data across services with GraphQL, REST, MongoDB, and Prisma. Implemented state with Zustand, Redux Toolkit, and React Query — cutting UI latency by 300ms. Maintained Node.js and Express.js services for core logic and third-party integrations.",
        highlights: ["Next.js 14", "OpenAI Vision API", "300ms"],
      },
      {
        label: "SHIPPED",
        text: "Deployed on Firebase and Vercel with Stripe payment integration, WCAG 2.1 accessibility compliance using ARIA and Axe-core, and a full performance pass — landing a 98% Lighthouse accessibility score.",
        highlights: ["98% Lighthouse"],
      },
      {
        label: "RESULT",
        callout: "98% accuracy on the core AI feature. Increased user retention. A platform that does exactly what it promises, consistently — which is why users kept paying.",
      },
    ],
  },
  {
    id: "nftverse",
    label: "NFTverse",
    sub: "React · TailwindCSS · React Hook Form · REST APIs · MongoDB · Jest",
    tags: ["Frontend", "Mobile UX", "Testing", "Performance"],
    period: "Jan 2023 – Jan 2024",
    rows: [
      {
        label: "PROBLEM",
        text: "NFTverse had a mobile experience that was losing users — slow interactions, clunky forms, unreliable search. The engineering needed tightening across the board before they could grow.",
      },
      {
        label: "BUILT",
        text: "Rebuilt the mobile UX with React, React Hook Form, TailwindCSS, and JavaScript. Implemented dynamic search and filtering against REST APIs and MongoDB, cutting interaction latency by 30%. Collaborated with design in Figma and engineering in GitHub Agile workflows to accelerate feature delivery by 20%.",
        highlights: ["30%", "20%"],
      },
      {
        label: "SHIPPED",
        text: "Added Jest and React Testing Library coverage across core user flows, eliminating regressions during feature releases. Supported deployment pipelines through version control and continuous improvement practices.",
      },
      {
        label: "RESULT",
        callout: "35% increase in user satisfaction on mobile. Faster feature delivery. A test suite that actually caught issues before users did.",
      },
    ],
  },
  {
    id: "ctpvfx",
    label: "CutPoint VFX",
    sub: "HTML · CSS · Vanilla JS · Vercel · EmailJS",
    tags: ["Web Design", "Animation", "VFX Industry", "Lead Gen"],
    period: "2025",
    rows: [
      {
        label: "PROBLEM",
        text: "CutPoint is a web agency for VFX studios. Generic sites killed their credibility before a pitch even landed. They needed something cinematic — a site that speaks the language of production managers.",
      },
      {
        label: "BUILT",
        text: "Designed and built a single-file cinematic marketing site with zero framework overhead — pure HTML, CSS, and vanilla JS on Vercel. Custom animated cursor with lag ring, live SMPTE timecode at 24fps, lens flare sweeps, particle network, film grain overlay, chromatic aberration on the hero, focus-pull scroll reveals, and a fully validated EmailJS contact form.",
        highlights: ["zero framework overhead"],
      },
      {
        label: "SHIPPED",
        text: "Live in 14 days from kickoff. Mobile-responsive with graceful degradation — custom cursor auto-disabled on touch devices. No npm dependencies. Nothing to break, nothing to update.",
        highlights: ["14 days"],
      },
      {
        label: "RESULT",
        callout: "A site production managers actually remember. CutPoint uses it to close a $10k build + $5k/month retainer, with a roster capped at 6 studios.",
      },
    ],
  },
];

function highlight(text: string, terms: string[]) {
  if (!terms || terms.length === 0) return <>{text}</>;
  const regex = new RegExp(`(${terms.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "g");
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, i) =>
        terms.includes(part) ? <strong key={i} style={{ color: "var(--text)", fontWeight: 500 }}>{part}</strong> : part
      )}
    </>
  );
}

export default function CaseStudy() {
  const [active, setActive] = useState("skinstric");
  const current = cases.find(c => c.id === active)!;

  return (
    <section id="case" style={{ padding: "100px 0", borderTop: "1px solid var(--border)" }}>
      <div className="wrap">
        <span className="eyebrow">// work shipped</span>
        <h2>Three projects. Real outcomes.</h2>

        {/* Tab switcher */}
        <div className="tabs">
          {cases.map(c => (
            <button
              key={c.id}
              className={`tab ${active === c.id ? "active" : ""}`}
              onClick={() => setActive(c.id)}
            >
              {c.label}
              <span className="tab-period">{c.period}</span>
            </button>
          ))}
        </div>

        {/* Case panel */}
        <div className="panel">
          <div className="panel-header">
            <div>
              <h3>{current.label}</h3>
              <p className="panel-sub">{current.sub}</p>
            </div>
            <div className="tags">
              {current.tags.map(t => <span key={t} className="tag">{t}</span>)}
            </div>
          </div>
          <div className="panel-body">
            {current.rows.map((row, i) => (
              <div key={i} className="row">
                <div className="row-label">{row.label}</div>
                <div className="row-content">
                  {row.callout ? (
                    <div className="callout">{row.callout}</div>
                  ) : (
                    <p>{highlight(row.text!, row.highlights || [])}</p>
                  )}
                </div>
              </div>
            ))}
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
          font-size: clamp(24px, 3vw, 34px);
          font-weight: 800;
          color: var(--text);
          margin-bottom: 40px;
        }
        .tabs {
          display: flex;
          gap: 1px;
          background: var(--border);
          border: 1px solid var(--border-bright);
          border-radius: 10px;
          overflow: hidden;
          margin-bottom: 32px;
        }
        @media (max-width: 640px) { .tabs { flex-direction: column; } }
        .tab {
          flex: 1;
          background: var(--surface);
          border: none;
          cursor: pointer;
          padding: 18px 20px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          transition: background 0.2s;
          text-align: left;
          font-family: var(--font-syne), sans-serif;
          font-size: 15px;
          font-weight: 700;
          color: var(--text-soft);
        }
        .tab:hover { background: var(--surface-2); color: var(--text); }
        .tab.active { background: var(--surface-2); color: var(--text); border-bottom: 2px solid var(--green); }
        .tab-period {
          font-family: var(--font-jetbrains), monospace;
          font-size: 11px;
          color: var(--text-soft);
          font-weight: 400;
        }
        .panel {
          background: var(--surface);
          border: 1px solid var(--border-bright);
          border-radius: 12px;
          overflow: hidden;
        }
        .panel-header {
          padding: 28px 36px;
          background: var(--surface-2);
          border-bottom: 1px solid var(--border);
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: 16px;
        }
        @media (max-width: 640px) { .panel-header { padding: 20px 24px; } }
        h3 {
          font-family: var(--font-syne), sans-serif;
          font-size: 20px;
          font-weight: 700;
          color: var(--text);
        }
        .panel-sub { font-size: 13px; color: var(--text-soft); margin-top: 4px; }
        .tags { display: flex; gap: 8px; flex-wrap: wrap; }
        .tag {
          font-family: var(--font-jetbrains), monospace;
          font-size: 11px;
          padding: 3px 8px;
          border-radius: 4px;
          background: var(--bg);
          border: 1px solid var(--border);
          color: var(--text-soft);
        }
        .panel-body { padding: 0 36px; }
        @media (max-width: 640px) { .panel-body { padding: 0 24px; } }
        .row {
          display: grid;
          grid-template-columns: 88px 1fr;
          gap: 24px;
          padding: 26px 0;
          border-bottom: 1px solid var(--border);
        }
        .row:last-child { border-bottom: none; }
        @media (max-width: 600px) { .row { grid-template-columns: 1fr; gap: 6px; } }
        .row-label {
          font-family: var(--font-jetbrains), monospace;
          font-size: 11px;
          color: var(--text-soft);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          padding-top: 3px;
          flex-shrink: 0;
        }
        .row-content { font-size: 15px; color: var(--text-mid); line-height: 1.7; }
        .callout {
          background: var(--green-dim);
          border: 1px solid rgba(0,229,160,0.2);
          border-radius: 8px;
          padding: 16px 20px;
          font-size: 15px;
          color: var(--green);
          font-weight: 500;
          line-height: 1.65;
        }
      `}</style>
    </section>
  );
}
