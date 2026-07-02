"use client";

export default function Nav() {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "18px 48px",
        background: "rgba(8,10,15,0.82)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-jetbrains), monospace",
          fontSize: 13,
          color: "var(--text-soft)",
          letterSpacing: "0.03em",
        }}
      >
        <span style={{ color: "var(--text)", fontWeight: 500 }}>
          Gibson Coutley
        </span>{" "}
        &nbsp;/&nbsp; Fractional Sr. Engineer
      </div>

      {/* Scarcity bar — the most important real estate on the page */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          fontFamily: "var(--font-jetbrains), monospace",
          fontSize: 12,
          background: "rgba(0,229,160,0.07)",
          border: "1px solid rgba(0,229,160,0.18)",
          borderRadius: 100,
          padding: "6px 14px",
          color: "var(--green)",
        }}
      >
        <span
          style={{
            width: 7,
            height: 7,
            borderRadius: "50%",
            background: "var(--green)",
            display: "inline-block",
            flexShrink: 0,
            animation: "pulse-ring 2.4s ease-in-out infinite",
          }}
        />
        <span>1 retainer slot open — Aug 2026</span>
        <a
          href="#cta"
          style={{
            color: "var(--green)",
            fontWeight: 600,
            textDecoration: "none",
            borderLeft: "1px solid rgba(0,229,160,0.3)",
            paddingLeft: 10,
            marginLeft: 2,
          }}
        >
          Claim it →
        </a>
      </div>
    </nav>
  );
}
