"use client";
export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>Gibson Coutley © 2026</span>
        <span>gibcoutley@gmail.com · (406) 850-7505 · Bozeman, MT</span>
      </div>

      <style jsx>{`
        footer {
          border-top: 1px solid var(--border);
          padding: 32px 0;
        }
        .wrap {
          max-width: 1080px;
          margin: 0 auto;
          padding: 0 48px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          font-family: var(--font-jetbrains), monospace;
          font-size: 12px;
          color: var(--text-soft);
        }
        @media (max-width: 768px) { .wrap { padding: 0 24px; } }
      `}</style>
    </footer>
  );
}
