"use client";
const services = [
  {
    icon: "⚙",
    title: "Feature Engineering",
    desc: "Ship production features directly in your Next.js or React codebase — auth, payments, dashboards, admin tooling, complex UI.",
    tags: ["Next.js", "TypeScript", "React", "Stripe"],
  },
  {
    icon: "◈",
    title: "AI Integration",
    desc: "Add AI where it actually earns its keep — chat interfaces, vision pipelines, LLM-powered workflows, wired into your product flow.",
    tags: ["OpenAI", "Vision API", "LangChain", "RAG"],
  },
  {
    icon: "⚡",
    title: "Performance",
    desc: "Lighthouse audits, code splitting, tree shaking, caching strategy — measurable load-time cuts, not vague 'optimization.'",
    tags: ["Core Web Vitals", "Vercel", "Edge"],
  },
  {
    icon: "⬢",
    title: "Backend & Data",
    desc: "API design, database modeling, integration work — Postgres, Prisma, GraphQL, REST. Data that doesn't break under load.",
    tags: ["Postgres", "Prisma", "GraphQL", "REST"],
  },
  {
    icon: "⧖",
    title: "CI/CD & DevOps",
    desc: "Set up or fix deployment pipelines on GitHub Actions and Vercel so releases stop being an event that everyone dreads.",
    tags: ["GitHub Actions", "Vercel", "Docker"],
  },
  {
    icon: "◎",
    title: "Architecture Reviews",
    desc: "Async code review and architecture calls — a senior second opinion for your existing devs, without adding headcount.",
    tags: ["Code Review", "System Design", "RFC"],
  },
];

export default function Services() {
  return (
    <section style={{ padding: "100px 0", borderTop: "1px solid var(--border)" }}>
      <div className="wrap">
        <span className="eyebrow">// services</span>
        <h2 style={{ fontFamily: "var(--font-syne), sans-serif", fontSize: "clamp(24px, 3vw, 34px)", fontWeight: 800 }}>
          The actual work I do.
        </h2>

        <div className="grid reveal">
          {services.map((s) => (
            <div key={s.title} className="card">
              <div className="icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <div className="tags">
                {s.tags.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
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
          margin-bottom: 20px;
          display: block;
        }
        .grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          background: var(--border);
          border: 1px solid var(--border-bright);
          border-radius: 12px;
          overflow: hidden;
          margin-top: 48px;
        }
        @media (max-width: 900px) { .grid { grid-template-columns: 1fr; } }
        .card {
          background: var(--surface);
          padding: 36px 32px;
          transition: background 0.2s;
        }
        .card:hover { background: var(--surface-2); }
        .icon {
          font-size: 22px;
          margin-bottom: 18px;
          color: var(--green);
        }
        h3 {
          font-family: var(--font-syne), sans-serif;
          font-size: 17px;
          font-weight: 700;
          margin-bottom: 10px;
          color: var(--text);
        }
        p {
          font-size: 14px;
          color: var(--text-soft);
          line-height: 1.65;
        }
        .tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 16px;
        }
        .tag {
          font-family: var(--font-jetbrains), monospace;
          font-size: 11px;
          padding: 3px 8px;
          border-radius: 4px;
          background: var(--surface-2);
          border: 1px solid var(--border);
          color: var(--text-soft);
        }
      `}</style>
    </section>
  );
}
