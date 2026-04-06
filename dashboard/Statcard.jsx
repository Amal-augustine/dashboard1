import { useState } from "react";

// ─── StatCard ─────────────────────────────────────────────
function StatCard({ label, value, subtitle }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={{
    
        background: "#ffffff",
        border: "1px solid #e8eaed",
        borderRadius: 14,
        padding: "28px 28px 24px",
        flex: 1,
        minWidth: 180,
        fontFamily: "'DM Sans', sans-serif",
        boxShadow: hovered ? "0 4px 20px rgba(0,0,0,0.07)" : "none",
        transition: "box-shadow 0.2s",
        cursor: "default",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 14 }}>
        <span
          style={{
            fontSize: 10.5,
            fontWeight: 600,
            letterSpacing: "0.08em",
            color: "#aab0bc",
            textTransform: "uppercase",
          }}
        >
          {label}
        </span>
        <span
          style={{
            width: 15,
            height: 15,
            borderRadius: "50%",
            border: "1.5px solid #d1d5db",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 9,
            color: "#aab0bc",
            cursor: "help",
            flexShrink: 0,
          }}
          title="More info"
        >
          ?
        </span>
      </div>

      <div
        style={{
          fontSize: 36,
          fontWeight: 800,
          color: "#0d0d0d",
          letterSpacing: "-1.5px",
          lineHeight: 1,
          marginBottom: 10,
        }}
      >
        {value}
      </div>

      {subtitle && (
        <p style={{ fontSize: 12.5, color: "#9ca3af", margin: 0 }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

function StatsGrid() {
  const cards = [
    { label: "Brand Visibility", value: "51.8%", subtitle: "Based on 3806 prompts simulated" },
    { label: "Citation Share", value: "12.0%", subtitle: "330 of 2825 citations" },
    { label: "Brand Ranking", value: "#1", subtitle: "Market leader" },
    { label: "Closest Competitor", value: "Netlify", subtitle: "Top competitor" },
  ];

  return (
    <div
      style={{
        display: "flex",
        gap: 16,
        flexWrap: "wrap",
        padding: "24px 32px",
        alignItems: "stretch",
      }}
    >
      {cards.map((c) => (
        <StatCard key={c.label} {...c} />
      ))}
    </div>
  );
}

export default StatsGrid;