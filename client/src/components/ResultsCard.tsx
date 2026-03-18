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

export type TikTokRow = {
  id: number;
  displayName: string;
  username: string;
  followers: number;
  engagementRate: number;
  niche: string;
  videos: number;
};

type Source = "LinkedIn" | "Maps" | "Website" | "Instagram" | "Reddit" | "TikTok";

type ResultsCardProps =
  | { source: Exclude<Source, "TikTok">; title: string; rows: LeadRow[] }
  | { source: "TikTok"; title: string; rows: TikTokRow[] };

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
  return name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
}

const avatarGradients = [
  "linear-gradient(135deg, #1A56DB, #60A5FA)",
  "linear-gradient(135deg, #7C3AED, #A78BFA)",
  "linear-gradient(135deg, #059669, #34D399)",
  "linear-gradient(135deg, #D97706, #FCD34D)",
  "linear-gradient(135deg, #DC2626, #F87171)",
];

const tiktokColors = ["#1A56DB", "#059669", "#D97706", "#7C3AED", "#DC2626", "#0891B2", "#BE185D"];

function getTikTokAvatarColor(name: string): string {
  return tiktokColors[name.charCodeAt(0) % tiktokColors.length];
}

function formatFollowers(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${Math.round(n / 1_000)}K`;
  return String(n);
}

function getEngagementStyle(rate: number): { bg: string; color: string } {
  if (rate >= 5) return { bg: "#ECFDF5", color: "#059669" };
  if (rate >= 2) return { bg: "#FFFBEB", color: "#D97706" };
  return { bg: "#FEF2F2", color: "#DC2626" };
}

export default function ResultsCard(props: ResultsCardProps) {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const { emoji, bg: badgeBg, color: badgeColor } = sourceConfig[props.source];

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
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 14 }}>{emoji}</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: "#18171A" }}>{props.title}</span>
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
            {props.source}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <button
            data-testid="btn-filter"
            style={{ padding: "4px 10px", fontSize: 11, fontFamily: '"Cabinet Grotesk", sans-serif', fontWeight: 600, background: "transparent", border: "1px solid #E8E8E4", borderRadius: 6, color: "#6B6870", cursor: "pointer" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#F4F3EF"; e.currentTarget.style.borderColor = "#D4D3CE"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "#E8E8E4"; }}
          >
            Filter
          </button>
          <button
            data-testid="btn-export-csv"
            style={{ padding: "4px 10px", fontSize: 11, fontFamily: '"Cabinet Grotesk", sans-serif', fontWeight: 600, background: "#0F172A", border: "1px solid #0F172A", borderRadius: 6, color: "#FFFFFF", cursor: "pointer" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#1A56DB"; e.currentTarget.style.borderColor = "#1A56DB"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "#0F172A"; e.currentTarget.style.borderColor = "#0F172A"; }}
          >
            ↓ Export CSV
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div style={{ overflowX: "auto" }}>
        {props.source === "TikTok" ? (
          /* ── TIKTOK TABLE ── */
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 580 }}>
            <thead>
              <tr>
                {["Creator", "Followers", "Eng. Rate", "Niche", "Videos", "Profile"].map((col) => (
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
              {props.rows.map((row) => {
                const r = row as TikTokRow;
                const isHovered = hoveredRow === r.id;
                const engStyle = getEngagementStyle(r.engagementRate);
                const avatarColor = getTikTokAvatarColor(r.displayName);
                return (
                  <tr
                    key={r.id}
                    data-testid={`tiktok-row-${r.id}`}
                    onMouseEnter={() => setHoveredRow(r.id)}
                    onMouseLeave={() => setHoveredRow(null)}
                    style={{ background: isHovered ? "#F4F3EF" : "#FFFFFF", transition: "background 0.1s" }}
                  >
                    {/* Creator */}
                    <td style={{ padding: "8px 12px", borderBottom: "1px solid #FAFAF8", verticalAlign: "middle" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ width: 28, height: 28, borderRadius: "50%", background: avatarColor, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 800, color: "#FFFFFF", flexShrink: 0 }}>
                          {r.displayName[0]}
                        </div>
                        <div style={{ display: "flex", flexDirection: "column" }}>
                          <span style={{ fontSize: 12.5, fontWeight: 600, color: "#18171A" }}>{r.displayName}</span>
                          <span style={{ fontFamily: '"DM Mono", monospace', fontSize: 10, color: "#A8A6AE" }}>{r.username}</span>
                        </div>
                      </div>
                    </td>

                    {/* Followers */}
                    <td style={{ padding: "8px 12px", borderBottom: "1px solid #FAFAF8", verticalAlign: "middle", fontFamily: '"DM Mono", monospace', fontSize: 11, color: "#18171A" }}>
                      {formatFollowers(r.followers)}
                    </td>

                    {/* Engagement Rate */}
                    <td style={{ padding: "8px 12px", borderBottom: "1px solid #FAFAF8", verticalAlign: "middle" }}>
                      <span style={{ fontFamily: '"DM Mono", monospace', fontSize: 10, fontWeight: 600, padding: "2px 6px", borderRadius: 4, background: engStyle.bg, color: engStyle.color }}>
                        {r.engagementRate}%
                      </span>
                    </td>

                    {/* Niche */}
                    <td style={{ padding: "8px 12px", borderBottom: "1px solid #FAFAF8", verticalAlign: "middle", fontSize: 11.5, color: "#6B6870" }}>
                      {r.niche}
                    </td>

                    {/* Videos */}
                    <td style={{ padding: "8px 12px", borderBottom: "1px solid #FAFAF8", verticalAlign: "middle", fontFamily: '"DM Mono", monospace', fontSize: 11, color: "#6B6870" }}>
                      {r.videos}
                    </td>

                    {/* Profile */}
                    <td style={{ padding: "8px 12px", borderBottom: "1px solid #FAFAF8", verticalAlign: "middle" }}>
                      <button
                        data-testid={`btn-view-${r.id}`}
                        style={{ background: "transparent", border: "1px solid #E8E8E4", color: "#1A56DB", fontSize: 10, fontWeight: 600, padding: "3px 8px", borderRadius: 4, cursor: "pointer", fontFamily: '"Cabinet Grotesk", sans-serif' }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = "#EEF3FF"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
                      >
                        View ↗
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          /* ── DEFAULT LEADS TABLE ── */
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 700 }}>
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
              {props.rows.map((row, i) => {
                const r = row as LeadRow;
                const isHovered = hoveredRow === r.id;
                const gradient = avatarGradients[i % avatarGradients.length];
                const { bg: sBg, color: sColor } = statusConfig[r.status];

                return (
                  <tr
                    key={r.id}
                    data-testid={`lead-row-${r.id}`}
                    onMouseEnter={() => setHoveredRow(r.id)}
                    onMouseLeave={() => setHoveredRow(null)}
                    style={{ background: isHovered ? "#F4F3EF" : "#FFFFFF", transition: "background 0.1s" }}
                  >
                    {/* PERSON */}
                    <td style={{ padding: "8px 12px", borderBottom: "1px solid #FAFAF8", verticalAlign: "middle" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ width: 24, height: 24, borderRadius: "50%", background: gradient, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, fontWeight: 800, color: "#FFFFFF", flexShrink: 0 }}>
                          {getInitials(r.name)}
                        </div>
                        <div>
                          <div style={{ fontSize: 12, fontWeight: 700, color: "#18171A" }}>{r.name}</div>
                          <div style={{ fontSize: 10, color: "#A8A6AE", marginTop: 1 }}>{r.title}</div>
                        </div>
                      </div>
                    </td>

                    {/* TITLE */}
                    <td style={{ padding: "8px 12px", borderBottom: "1px solid #FAFAF8", verticalAlign: "middle", fontSize: 11.5, color: "#18171A" }}>
                      {r.title}
                    </td>

                    {/* EMAIL */}
                    <td style={{ padding: "8px 12px", borderBottom: "1px solid #FAFAF8", verticalAlign: "middle", fontFamily: '"DM Mono", monospace', fontSize: 10.5, color: "#1A56DB" }}>
                      {r.email || <span style={{ color: "#A8A6AE" }}>—</span>}
                    </td>

                    {/* STATUS */}
                    <td style={{ padding: "8px 12px", borderBottom: "1px solid #FAFAF8", verticalAlign: "middle" }}>
                      <span
                        data-testid={`status-badge-${r.id}`}
                        style={{ display: "inline-flex", alignItems: "center", gap: 3, fontFamily: '"DM Mono", monospace', fontSize: 9.5, fontWeight: 600, padding: "2px 6px", borderRadius: 8, background: sBg, color: sColor }}
                      >
                        <span style={{ width: 4, height: 4, borderRadius: "50%", background: sColor, display: "inline-block", flexShrink: 0 }} />
                        {r.status}
                      </span>
                    </td>

                    {/* ACTION */}
                    <td style={{ padding: "8px 12px", borderBottom: "1px solid #FAFAF8", verticalAlign: "middle" }}>
                      <button
                        data-testid={`btn-view-${r.id}`}
                        style={{ padding: "3px 8px", fontSize: 10, fontFamily: '"Cabinet Grotesk", sans-serif', fontWeight: 600, background: "transparent", border: "1px solid #E8E8E4", borderRadius: 5, color: "#6B6870", cursor: "pointer" }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = "#F4F3EF"; e.currentTarget.style.color = "#18171A"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#6B6870"; }}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
