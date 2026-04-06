const filters = ["All Platforms", "Last 7 days", "All Topics"];

export default function TopBar({ title = "Dashboard" }) {
  return (
    <div
      style={{
        
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "20px 32px 0",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <h1
        style={{
          fontSize: 22,
          fontWeight: 700,
          color: "#0d0d0d",
          margin: 0,
          letterSpacing: "-0.5px",
        }}
      >
        {title}
      </h1>

      <div style={{ display: "flex", gap: 8 }}>
        {filters.map((f) => (
          <button
            key={f}
            style={{
              padding: "6px 14px",
              border: "1px solid #e0e2e6",
              borderRadius: 8,
              background: "#ffffff",
              color: "#374151",
              fontSize: 12.5,
              fontWeight: 500,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 5,
              fontFamily: "'DM Sans', sans-serif",
              transition: "border-color 0.15s",
            }}
          >
            {f}
            <span style={{ fontSize: 9, color: "#9ca3af" }}>▼</span>
          </button>
        ))}
      </div>
    </div>
  );
}