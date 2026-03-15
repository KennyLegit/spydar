import { useState } from "react";
import { useLocation } from "wouter";

const statCards = [
  { label: "TOTAL LEADS",      value: "847",   change: "↑ +64 this week",    positive: true  },
  { label: "EMAILS VERIFIED",  value: "612",   change: "↑ 72% valid rate",   positive: true  },
  { label: "CREDITS USED",     value: "1,760", change: "↓ 1,240 remaining",  positive: false },
  { label: "SESSIONS RUN",     value: "38",    change: "↑ +5 today",         positive: true  },
];

const activityRows = [
  { icon: "🔗", iconBg: "#DBEAFE", title: "LinkedIn — Flutterwave Decision Makers", sub: "2 hours ago · Completed",  count: "34 leads"   },
  { icon: "🗺️", iconBg: "#FEF3C7", title: "Google Maps — Dentists Victoria Island",  sub: "5 hours ago · Completed",  count: "78 biz"     },
  { icon: "📸", iconBg: "#FCE7F3", title: "Instagram — #saas founders",              sub: "1 day ago · Completed",    count: "52 profiles"},
  { icon: "✅", iconBg: "#ECFDF5", title: "Email Validation — 120 emails",           sub: "2 days ago · 89 valid",    count: "89 valid"   },
  { icon: "👽", iconBg: "#FEE2E2", title: "Reddit — CRM frustration",               sub: "3 days ago · Completed",   count: "41 posts"   },
];

const sourceRows = [
  { emoji: "🔗", name: "LinkedIn",    pct: 72 },
  { emoji: "🗺️", name: "Google Maps", pct: 51 },
  { emoji: "🌐", name: "Website",     pct: 38 },
  { emoji: "📸", name: "Instagram",   pct: 24 },
  { emoji: "👽", name: "Reddit",      pct: 16 },
];

function StatCard({ label, value, change, positive }: typeof statCards[0]) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#FFFFFF",
        border: "1px solid #E8E8E4",
        borderRadius: 10,
        padding: "16px 18px",
        transition: "box-shadow 0.15s",
        boxShadow: hovered ? "0 4px 12px rgba(0,0,0,0.07)" : "none",
      }}
    >
      <div
        style={{
          fontFamily: '"DM Mono", monospace',
          fontSize: 10,
          fontWeight: 700,
          color: "#A8A6AE",
          textTransform: "uppercase",
          letterSpacing: "0.6px",
          marginBottom: 7,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: '"DM Mono", monospace',
          fontSize: 26,
          fontWeight: 800,
          color: "#18171A",
          letterSpacing: "-1px",
          marginBottom: 4,
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontSize: 11,
          fontWeight: 600,
          color: positive ? "#059669" : "#DC2626",
          fontFamily: '"Cabinet Grotesk", sans-serif',
        }}
      >
        {change}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [, navigate] = useLocation();
  const [ctaHovered, setCtaHovered] = useState(false);

  return (
    <div
      data-testid="page-dashboard"
      style={{
        flex: 1,
        overflowY: "auto",
        padding: "28px 36px",
        background: "#FAFAF8",
        fontFamily: '"Cabinet Grotesk", sans-serif',
      }}
    >
      {/* GREETING */}
      <div style={{ marginBottom: 24 }}>
        <h2
          style={{
            fontFamily: '"Cabinet Grotesk", sans-serif',
            fontSize: 21,
            fontWeight: 800,
            letterSpacing: "-0.4px",
            color: "#18171A",
            marginBottom: 4,
          }}
        >
          Good morning, Ade 👋
        </h2>
        <p style={{ fontSize: 13, color: "#6B6870", margin: 0 }}>
          Here's a snapshot of your leads and scraping activity.
        </p>
      </div>

      {/* STAT CARDS GRID */}
      <div
        data-testid="stat-cards"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 10,
          marginBottom: 24,
        }}
      >
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </div>

      {/* TWO-COLUMN PANEL GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.5fr 1fr",
          gap: 12,
          marginBottom: 20,
        }}
      >
        {/* LEFT PANEL — Recent Activity */}
        <div
          data-testid="panel-activity"
          style={{
            background: "#FFFFFF",
            border: "1px solid #E8E8E4",
            borderRadius: 10,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              padding: "13px 16px",
              borderBottom: "1px solid #E8E8E4",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span style={{ fontSize: 12.5, fontWeight: 700, color: "#18171A" }}>
              Recent Activity
            </span>
            <button
              data-testid="btn-view-all"
              style={{
                background: "transparent",
                border: "1px solid #E8E8E4",
                color: "#6B6870",
                fontSize: 11,
                padding: "4px 10px",
                borderRadius: 5,
                cursor: "pointer",
                fontFamily: '"Cabinet Grotesk", sans-serif',
                fontWeight: 500,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#F4F3EF";
                e.currentTarget.style.borderColor = "#D4D3CE";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.borderColor = "#E8E8E4";
              }}
            >
              View all
            </button>
          </div>

          <div style={{ padding: "0 16px" }}>
            {activityRows.map((row, i) => (
              <div
                key={row.title}
                data-testid={`activity-row-${i}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "10px 0",
                  borderBottom: i < activityRows.length - 1 ? "1px solid #E8E8E4" : "none",
                }}
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 7,
                    background: row.iconBg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 13,
                    flexShrink: 0,
                  }}
                >
                  {row.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: 11.5,
                      fontWeight: 600,
                      color: "#18171A",
                      marginBottom: 1,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {row.title}
                  </div>
                  <div style={{ fontSize: 10.5, color: "#A8A6AE" }}>{row.sub}</div>
                </div>
                <div
                  style={{
                    fontFamily: '"DM Mono", monospace',
                    fontSize: 11,
                    color: "#6B6870",
                    fontWeight: 500,
                    flexShrink: 0,
                  }}
                >
                  {row.count}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT PANEL — Leads by Source */}
        <div
          data-testid="panel-sources"
          style={{
            background: "#FFFFFF",
            border: "1px solid #E8E8E4",
            borderRadius: 10,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              padding: "13px 16px",
              borderBottom: "1px solid #E8E8E4",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span style={{ fontSize: 12.5, fontWeight: 700, color: "#18171A" }}>
              Leads by Source
            </span>
          </div>

          <div style={{ padding: "0 16px" }}>
            {sourceRows.map((row, i) => (
              <div
                key={row.name}
                data-testid={`source-row-${i}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "9px 0",
                  borderBottom: i < sourceRows.length - 1 ? "1px solid #E8E8E4" : "none",
                }}
              >
                <span style={{ fontSize: 13 }}>{row.emoji}</span>
                <span
                  style={{
                    fontSize: 11.5,
                    fontWeight: 500,
                    color: "#18171A",
                    flex: 1,
                  }}
                >
                  {row.name}
                </span>
                <div
                  style={{
                    width: 72,
                    height: 3,
                    background: "#D4D3CE",
                    borderRadius: 2,
                    overflow: "hidden",
                    flexShrink: 0,
                  }}
                >
                  <div
                    style={{
                      width: `${row.pct}%`,
                      height: "100%",
                      background: "#1A56DB",
                      borderRadius: 2,
                    }}
                  />
                </div>
                <div
                  style={{
                    fontFamily: '"DM Mono", monospace',
                    fontSize: 10,
                    color: "#A8A6AE",
                    width: 28,
                    textAlign: "right",
                    flexShrink: 0,
                  }}
                >
                  {row.pct}%
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM CTA BANNER */}
      <div
        data-testid="cta-banner"
        style={{
          background: "#0F172A",
          borderRadius: 10,
          padding: "20px 24px",
          display: "flex",
          alignItems: "center",
          gap: 20,
          maxWidth: 640,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative spider */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            right: 20,
            top: "50%",
            transform: "translateY(-50%)",
            fontSize: 56,
            opacity: 0.06,
            pointerEvents: "none",
            userSelect: "none",
            lineHeight: 1,
          }}
        >
          🕷
        </div>

        {/* Left: text */}
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 14,
              fontWeight: 800,
              color: "#FFFFFF",
              marginBottom: 3,
            }}
          >
            Ready to find more leads?
          </div>
          <div
            style={{
              fontSize: 11.5,
              color: "rgba(255,255,255,0.45)",
            }}
          >
            1,240 credits left · Start a new Spydar search
          </div>
        </div>

        {/* Right: CTA button */}
        <button
          data-testid="btn-start-searching"
          onClick={() => navigate("/")}
          onMouseEnter={() => setCtaHovered(true)}
          onMouseLeave={() => setCtaHovered(false)}
          style={{
            background: ctaHovered ? "#1247C0" : "#1A56DB",
            color: "#FFFFFF",
            fontSize: 12,
            fontWeight: 600,
            padding: "9px 18px",
            borderRadius: 5,
            border: "none",
            cursor: "pointer",
            fontFamily: '"Cabinet Grotesk", sans-serif',
            transition: "background 0.12s",
            flexShrink: 0,
            whiteSpace: "nowrap",
          }}
        >
          Start searching →
        </button>
      </div>
    </div>
  );
}
