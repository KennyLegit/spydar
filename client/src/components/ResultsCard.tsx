import { useState } from "react";

type LeadStatus = "Valid" | "Risky" | "Invalid" | "N/A";

export type LeadRow = {
  id: number;
  name: string;
  title: string;
  email: string;
  status: LeadStatus;
  avatarColor?: string;
};

type Source = "LinkedIn" | "Maps" | "Website" | "Instagram" | "Reddit" | "TikTok";

type ResultsCardProps = {
  source: Source;
  title: string;
  rows: LeadRow[];
};

const sourceConfig: Record<Source, { emoji: string; bg: string; color: string }> = {
  LinkedIn:  { emoji: "🔗", bg: "#DBEAFE", color: "#1E40AF" },
  Maps:      { emoji: "🗺️", bg: "#FEF3C7", color: "#92400E" },
  Website:   { emoji: "🌐", bg: "#EDE9FE", color: "#5B21B6" },
  Instagram: { emoji: "📸", bg: "#FCE7F3", color: "#9D174D" },
  Reddit:    { emoji: "👽", bg: "#FEE2E2", color: "#991B1B" },
  TikTok:    { emoji: "🎵", bg: "#F0FDF4", color: "#166534" },
};

const statusConfig: Record<LeadStatus, { bg: string; color: string; dot: string }> = {
  Valid:   { bg: "#ECFDF5", color: "#059669", dot: "#059669" },
  Risky:   { bg: "#FFFBEB", color: "#D97706", dot: "#D97706" },
  Invalid: { bg: "#FEF2F2", color: "#DC2626", dot: "#DC2626" },
  "N/A":   { bg: "#F4F3EF", color: "#A8A6AE", dot: "#A8A6AE" },
};

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

const avatarGradients = [
  "linear-gradient(135deg, #1A56DB, #60A5FA)",
  "linear-gradient(135deg, #7C3AED, #A78BFA)",
  "linear-gradient(135deg, #059669, #34D399)",
  "linear-gradient(135deg, #D97706, #FCD34D)",
  "linear-gradient(135deg, #DC2626, #F87171)",
];

export default function ResultsCard({ source, title, rows }: ResultsCardProps) {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const { emoji, bg: badgeBg, color: badgeColor } = sourceConfig[source];

  return (
    <div
      data-testid="results-card"
      style={{
        background: "#FFFFFF",
        border: "1px solid #E8E8E4",
        borderRadius: 10,
        overflow: "hidden",
        marginTop: 8,
        boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
        fontFamily: '"Cabinet Grotesk", sans-serif',
      }}
    >
      {/* CARD HEADER */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 14px",
          borderBottom: "1px solid #E8E8E4",
          background: "#FAFAF8",
        }}
      >
        {/* LEFT: emoji + title + badge */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 14 }}>{emoji}</span>
          <span
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: "#18171A",
            }}
          >
            {title}
          </span>
          <span
            data-testid="source-badge"
            style={{
              fontFamily: '"DM Mono", monospace',
              fontSize: 9,
              fontWeight: 600,
              padding: "2px 6px",
              borderRadius: 3,
              background: badgeBg,
              color: badgeColor,
              letterSpacing: "0.2px",
            }}
          >
            {source}
          </span>
        </div>

        {/* RIGHT: Filter + Export CSV */}
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <button
            data-testid="btn-filter"
            style={{
              padding: "4px 10px",
              fontSize: 11,
              fontFamily: '"Cabinet Grotesk", sans-serif',
              fontWeight: 600,
              background: "transparent",
              border: "1px solid #E8E8E4",
              borderRadius: 6,
              color: "#6B6870",
              cursor: "pointer",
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
            Filter
          </button>
          <button
            data-testid="btn-export-csv"
            style={{
              padding: "4px 10px",
              fontSize: 11,
              fontFamily: '"Cabinet Grotesk", sans-serif',
              fontWeight: 600,
              background: "#0F172A",
              border: "1px solid #0F172A",
              borderRadius: 6,
              color: "#FFFFFF",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#1A56DB";
              e.currentTarget.style.borderColor = "#1A56DB";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#0F172A";
              e.currentTarget.style.borderColor = "#0F172A";
            }}
          >
            ↓ Export CSV
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            minWidth: 700,
          }}
        >
          <thead>
            <tr>
              {["Person", "Title", "Email", "Status", ""].map((col) => (
                <th
                  key={col}
                  style={{
                    fontFamily: '"DM Mono", monospace',
                    fontSize: 9.5,
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    color: "#A8A6AE",
                    fontWeight: 500,
                    padding: "7px 12px",
                    textAlign: "left",
                    borderBottom: "1px solid #E8E8E4",
                    background: "#FFFFFF",
                  }}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => {
              const isHovered = hoveredRow === row.id;
              const gradient = avatarGradients[i % avatarGradients.length];
              const { bg: sBg, color: sColor } = statusConfig[row.status];

              return (
                <tr
                  key={row.id}
                  data-testid={`lead-row-${row.id}`}
                  onMouseEnter={() => setHoveredRow(row.id)}
                  onMouseLeave={() => setHoveredRow(null)}
                  style={{ background: isHovered ? "#F4F3EF" : "#FFFFFF", transition: "background 0.1s" }}
                >
                  {/* PERSON */}
                  <td style={{ padding: "8px 12px", borderBottom: "1px solid #FAFAF8", verticalAlign: "middle" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: "50%",
                          background: gradient,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 8,
                          fontWeight: 800,
                          color: "#FFFFFF",
                          flexShrink: 0,
                        }}
                      >
                        {getInitials(row.name)}
                      </div>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 700, color: "#18171A" }}>{row.name}</div>
                        <div style={{ fontSize: 10, color: "#A8A6AE", marginTop: 1 }}>{row.title}</div>
                      </div>
                    </div>
                  </td>

                  {/* TITLE */}
                  <td
                    style={{
                      padding: "8px 12px",
                      borderBottom: "1px solid #FAFAF8",
                      verticalAlign: "middle",
                      fontSize: 11.5,
                      color: "#18171A",
                    }}
                  >
                    {row.title}
                  </td>

                  {/* EMAIL */}
                  <td
                    style={{
                      padding: "8px 12px",
                      borderBottom: "1px solid #FAFAF8",
                      verticalAlign: "middle",
                      fontFamily: '"DM Mono", monospace',
                      fontSize: 10.5,
                      color: "#1A56DB",
                    }}
                  >
                    {row.email || <span style={{ color: "#A8A6AE" }}>—</span>}
                  </td>

                  {/* STATUS */}
                  <td
                    style={{
                      padding: "8px 12px",
                      borderBottom: "1px solid #FAFAF8",
                      verticalAlign: "middle",
                    }}
                  >
                    <span
                      data-testid={`status-badge-${row.id}`}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 3,
                        fontFamily: '"DM Mono", monospace',
                        fontSize: 9.5,
                        fontWeight: 600,
                        padding: "2px 6px",
                        borderRadius: 8,
                        background: sBg,
                        color: sColor,
                      }}
                    >
                      <span
                        style={{
                          width: 4,
                          height: 4,
                          borderRadius: "50%",
                          background: sColor,
                          display: "inline-block",
                          flexShrink: 0,
                        }}
                      />
                      {row.status}
                    </span>
                  </td>

                  {/* ACTION */}
                  <td
                    style={{
                      padding: "8px 12px",
                      borderBottom: "1px solid #FAFAF8",
                      verticalAlign: "middle",
                    }}
                  >
                    <button
                      data-testid={`btn-view-${row.id}`}
                      style={{
                        padding: "3px 8px",
                        fontSize: 10,
                        fontFamily: '"Cabinet Grotesk", sans-serif',
                        fontWeight: 600,
                        background: "transparent",
                        border: "1px solid #E8E8E4",
                        borderRadius: 5,
                        color: "#6B6870",
                        cursor: "pointer",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "#F4F3EF";
                        e.currentTarget.style.color = "#18171A";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "transparent";
                        e.currentTarget.style.color = "#6B6870";
                      }}
                    >
                      View
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
