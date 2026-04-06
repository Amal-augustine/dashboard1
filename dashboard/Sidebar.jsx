import { useState } from "react";

const navItems = {
  Analytics: ["Dashboard", "Prompts", "Competitors", "Sentiment", "Sources"],
  Action: ["Blogs", "Outreach", "Audits"],
  Team: ["Team Members"],
};

const bottomItems = ["Settings", "Knowledge Base", "Logout"];

export default function Sidebar({ active = "Dashboard", onNavigate }) {

  return (
    <aside
      style={{
        minHeight: "100vh",
        background: "#ffffff",
        borderRight: "1px solid #e8eaed",
        display: "flex",
        flexDirection: "column",
        transition: "width 0.25s ease",
        overflow: "hidden",
        fontFamily: "'DM Sans', sans-serif",
        position: "relative",
        flexShrink: 0,
        width:"10%"
      }}
    >
      <div style={{ padding: "20px 16px 28px", display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            width: 32,
            height: 32,
            background: "#0d0d0d",
            borderRadius: "50%",
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 1L13 7L7 13L1 7L7 1Z" fill="white" />
          </svg>
        </div>
          <span style={{ fontWeight: 700, fontSize: 15, color: "#0d0d0d", letterSpacing: "-0.3px" }}>
            Brandly
          </span>
        
      </div>

      <nav style={{ flex: 1, padding: "0 8px" }}>
        {Object.entries(navItems).map(([group, items]) => (
          <div key={group} style={{ marginBottom: 24 }}>
            { (
              <p
                style={{
                  fontSize: 10,
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  color: "#aab0bc",
                  textTransform: "uppercase",
                  margin: "0 0 6px 8px",
                }}
              >
                {group}
              </p>
            )}
            {items.map((item) => {
              const isActive = item === active;
              return (
                <button
                  key={item}
                  onClick={() => onNavigate?.(item)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    width: "100%",
                    padding: "7px 10px",
                    borderRadius: 8,
                    border: "none",
                    background: isActive ? "#f0f1f3" : "transparent",
                    color: isActive ? "#0d0d0d" : "#6b7280",
                    fontWeight: isActive ? 600 : 400,
                    fontSize: 13.5,
                    cursor: "pointer",
                    textAlign: "left",
                    fontFamily: "'DM Sans', sans-serif",
                    transition: "background 0.15s, color 0.15s",
                    whiteSpace: "nowrap",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) e.currentTarget.style.background = "#f7f8fa";
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.background = "transparent";
                  }}
                >
                  {item}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Bottom items */}
      <div style={{ padding: "12px 8px", borderTop: "1px solid #e8eaed" }}>
        {bottomItems.map((item) => (
          <button
            key={item}
            style={{
              display: "flex",
              alignItems: "center",
              width: "100%",
              padding: "7px 10px",
              borderRadius: 8,
              border: "none",
              background: "transparent",
              color: "#6b7280",
              fontSize: 13.5,
              cursor: "pointer",
              textAlign: "left",
              fontFamily: "'DM Sans', sans-serif",
              whiteSpace: "nowrap",
            }}
          >
            {item}
          </button>
        ))}

      </div>
    </aside>
  );
}