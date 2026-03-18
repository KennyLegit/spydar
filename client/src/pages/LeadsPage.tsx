import { useState } from "react";
import { useLocation } from "wouter";

type Source = "LinkedIn" | "Maps" | "Website" | "Instagram" | "Reddit" | "TikTok";
type LeadStatus = "Valid" | "Risky" | "Invalid" | "N/A";

type Lead = {
  id: number;
  initials: string;
  avatarColor: string;
  name: string;
  title: string;
  email: string;
  phone: string;
  company: string;
  source: Source;
  status: LeadStatus;
  added: string;
};

const sourceConfig: Record<Source, { bg: string; color: string }> = {
  LinkedIn:  { bg: "#DBEAFE", color: "#1E40AF" },
  Maps:      { bg: "#FEF3C7", color: "#92400E" },
  Website:   { bg: "#EDE9FE", color: "#5B21B6" },
  Instagram: { bg: "#FCE7F3", color: "#9D174D" },
  Reddit:    { bg: "#FEE2E2", color: "#991B1B" },
  TikTok:    { bg: "#F0FDF4", color: "#166534" },
};

const statusConfig: Record<LeadStatus, { bg: string; color: string }> = {
  Valid:   { bg: "#ECFDF5", color: "#059669" },
  Risky:   { bg: "#FFFBEB", color: "#D97706" },
  Invalid: { bg: "#FEF2F2", color: "#DC2626" },
  "N/A":   { bg: "#F4F3EF", color: "#A8A6AE" },
};

const sampleLeads: Lead[] = [
  {
    id: 1,
    initials: "OA",
    avatarColor: "#1A56DB",
    name: "Olugbenga Agboola",
    title: "CEO & Co-founder",
    email: "gb@flutterwave.com",
    phone: "+234 801 234 5678",
    company: "Flutterwave",
    source: "LinkedIn",
    status: "Valid",
    added: "2h ago",
  },
  {
    id: 2,
    initials: "MD",
    avatarColor: "#059669",
    name: "Mamadou Diallo",
    title: "VP West Africa",
    email: "m.diallo@flutterwave.com",
    phone: "",
    company: "Flutterwave",
    source: "LinkedIn",
    status: "Valid",
    added: "2h ago",
  },
  {
    id: 3,
    initials: "JA",
    avatarColor: "#D97706",
    name: "James Akintunde",
    title: "Head of Marketing",
    email: "j.akintunde@moove.io",
    phone: "",
    company: "Moove Africa",
    source: "Website",
    status: "Valid",
    added: "5h ago",
  },
  {
    id: 4,
    initials: "NK",
    avatarColor: "#7C3AED",
    name: "Nadia Kamara",
    title: "Co-founder & COO",
    email: "nadia@paystack.com",
    phone: "+234 802 987 6543",
    company: "Paystack",
    source: "LinkedIn",
    status: "Risky",
    added: "1d ago",
  },
  {
    id: 5,
    initials: "EL",
    avatarColor: "#DC2626",
    name: "Emeka Lawal",
    title: "Director of Sales",
    email: "",
    phone: "",
    company: "Kuda Bank",
    source: "Maps",
    status: "Invalid",
    added: "2d ago",
  },
];

const filterChips = ["All (847)", "✓ Valid email", "🔗 LinkedIn", "🗺️ Maps", "C-Suite"];

export default function LeadsPage() {
  const [, navigate] = useLocation();
  const [leads, setLeads] = useState<Lead[]>(sampleLeads);
  const [searchValue, setSearchValue] = useState("");
  const [activeFilter, setActiveFilter] = useState("All (847)");
  const [exportHovered, setExportHovered] = useState(false);
  const [filterHovered, setFilterHovered] = useState(false);

  return (
    <div
      data-testid="page-leads"
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        background: "#FAFAF8",
        fontFamily: '"Cabinet Grotesk", sans-serif',
      }}
    >
      {/* STICKY TOOLBAR */}
      <div
        style={{
          flexShrink: 0,
          padding: "13px 20px",
          borderBottom: "1px solid #E8E8E4",
          background: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          gap: 8,
          flexWrap: "wrap",
        }}
      >
        {/* Search input */}
        <input
          data-testid="input-search"
          className="leads-search"
          type="text"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          placeholder="🔍  Search by name, email, company..."
          style={{
            flex: 1,
            maxWidth: 300,
            background: "#F4F3EF",
            border: "1px solid #E8E8E4",
            borderRadius: 5,
            padding: "6px 11px",
            fontSize: 12.5,
            fontFamily: '"Cabinet Grotesk", sans-serif',
            color: "#18171A",
            outline: "none",
            transition: "border-color 0.14s, background 0.14s",
          }}
        />

        {/* Filter chips */}
        {filterChips.map((chip) => {
          const isActive = chip === activeFilter;
          return (
            <button
              key={chip}
              data-testid={`filter-chip-${chip.replace(/[^a-zA-Z0-9]/g, "").toLowerCase()}`}
              onClick={() => setActiveFilter(chip)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "5px 10px",
                borderRadius: 14,
                fontSize: 11,
                fontWeight: 600,
                fontFamily: '"Cabinet Grotesk", sans-serif',
                border: `1px solid ${isActive ? "#0F172A" : "#E8E8E4"}`,
                background: isActive ? "#0F172A" : "#FFFFFF",
                color: isActive ? "#FFFFFF" : "#6B6870",
                cursor: "pointer",
                transition: "all 0.12s",
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.background = "#F4F3EF";
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.background = "#FFFFFF";
              }}
            >
              {chip}
            </button>
          );
        })}

        {/* Right-side actions */}
        <div style={{ marginLeft: "auto", display: "flex", gap: 7 }}>
          <button
            data-testid="btn-toggle-empty"
            onClick={() => setLeads((prev) => (prev.length > 0 ? [] : sampleLeads))}
            style={{
              background: "transparent",
              border: "1px solid #E8E8E4",
              color: "#A8A6AE",
              fontSize: 10,
              fontWeight: 600,
              padding: "5px 10px",
              borderRadius: 5,
              cursor: "pointer",
              fontFamily: '"Cabinet Grotesk", sans-serif',
            }}
          >
            {leads.length > 0 ? "Clear" : "Restore"}
          </button>
          <button
            data-testid="btn-filter"
            onMouseEnter={() => setFilterHovered(true)}
            onMouseLeave={() => setFilterHovered(false)}
            style={{
              background: filterHovered ? "#F4F3EF" : "transparent",
              border: "1px solid #E8E8E4",
              color: "#6B6870",
              fontSize: 11,
              fontWeight: 600,
              padding: "5px 11px",
              borderRadius: 5,
              cursor: "pointer",
              fontFamily: '"Cabinet Grotesk", sans-serif',
              transition: "background 0.12s",
            }}
          >
            Filter ▾
          </button>
          <button
            data-testid="btn-export-csv"
            onMouseEnter={() => setExportHovered(true)}
            onMouseLeave={() => setExportHovered(false)}
            style={{
              background: exportHovered ? "#1A56DB" : "#0F172A",
              color: "#FFFFFF",
              fontSize: 11,
              fontWeight: 600,
              padding: "5px 11px",
              borderRadius: 5,
              border: "none",
              cursor: "pointer",
              fontFamily: '"Cabinet Grotesk", sans-serif',
              transition: "background 0.12s",
            }}
          >
            ↓ Export CSV
          </button>
        </div>
      </div>

      {/* EMPTY STATE */}
      {leads.length === 0 && (
        <div
          data-testid="leads-empty"
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "80px 40px",
          }}
        >
          <div style={{ fontSize: 48, color: "#D4D3CE", marginBottom: 16, lineHeight: 1 }}>🕷</div>
          <div
            style={{
              fontFamily: '"Cabinet Grotesk", sans-serif',
              fontSize: 16,
              fontWeight: 800,
              color: "#18171A",
              marginBottom: 6,
            }}
          >
            No leads yet
          </div>
          <div
            style={{
              fontSize: 13,
              color: "#6B6870",
              fontFamily: '"Cabinet Grotesk", sans-serif',
              maxWidth: 300,
              lineHeight: 1.5,
              marginBottom: 20,
            }}
          >
            Run your first Spydar search to start building your leads database.
          </div>
          <button
            data-testid="btn-start-searching"
            onClick={() => navigate("/")}
            style={{
              background: "#1A56DB",
              color: "#FFFFFF",
              fontSize: 13,
              fontWeight: 600,
              padding: "10px 20px",
              borderRadius: 5,
              border: "none",
              cursor: "pointer",
              fontFamily: '"Cabinet Grotesk", sans-serif',
            }}
          >
            Start searching →
          </button>
        </div>
      )}

      {/* SCROLLABLE TABLE AREA */}
      {leads.length > 0 && (
      <div style={{ flex: 1, overflowY: "auto", overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            minWidth: 820,
          }}
        >
          <thead>
            <tr>
              <th
                style={{
                  width: 36,
                  padding: "9px 14px",
                  borderBottom: "1px solid #E8E8E4",
                  background: "#FFFFFF",
                  position: "sticky",
                  top: 0,
                  zIndex: 1,
                  textAlign: "left",
                }}
              >
                <input
                  data-testid="checkbox-master"
                  type="checkbox"
                  style={{ accentColor: "#1A56DB", width: 13, height: 13, cursor: "pointer" }}
                />
              </th>
              {["Person", "Email", "Phone", "Company", "Source", "Status", "Added", ""].map((col) => (
                <th
                  key={col}
                  style={{
                    fontFamily: '"DM Mono", monospace',
                    fontSize: 9.5,
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    color: "#A8A6AE",
                    fontWeight: 500,
                    padding: "9px 14px",
                    textAlign: "left",
                    borderBottom: "1px solid #E8E8E4",
                    background: "#FFFFFF",
                    position: "sticky",
                    top: 0,
                    zIndex: 1,
                    whiteSpace: "nowrap",
                  }}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => {
              const src = sourceConfig[lead.source];
              const st = statusConfig[lead.status];

              return (
                <tr
                  key={lead.id}
                  data-testid={`lead-row-${lead.id}`}
                  style={{ transition: "background 0.1s" }}
                  onMouseEnter={(e) => {
                    Array.from(e.currentTarget.querySelectorAll("td")).forEach(
                      (td) => ((td as HTMLElement).style.background = "#F4F3EF")
                    );
                  }}
                  onMouseLeave={(e) => {
                    Array.from(e.currentTarget.querySelectorAll("td")).forEach(
                      (td) => ((td as HTMLElement).style.background = "")
                    );
                  }}
                >
                  {/* Checkbox */}
                  <td style={{ padding: "9px 14px", borderBottom: "1px solid #FAFAF8", verticalAlign: "middle" }}>
                    <input
                      data-testid={`checkbox-${lead.id}`}
                      type="checkbox"
                      style={{ accentColor: "#1A56DB", width: 13, height: 13, cursor: "pointer" }}
                    />
                  </td>

                  {/* Person */}
                  <td style={{ padding: "9px 14px", borderBottom: "1px solid #FAFAF8", verticalAlign: "middle" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: "50%",
                          background: lead.avatarColor,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 9,
                          fontWeight: 800,
                          color: "#FFFFFF",
                          flexShrink: 0,
                        }}
                      >
                        {lead.initials}
                      </div>
                      <div>
                        <div style={{ fontSize: 12.5, fontWeight: 600, color: "#18171A" }}>
                          {lead.name}
                        </div>
                        <div style={{ fontSize: 10, color: "#A8A6AE", marginTop: 1 }}>
                          {lead.title}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Email */}
                  <td style={{ padding: "9px 14px", borderBottom: "1px solid #FAFAF8", verticalAlign: "middle" }}>
                    {lead.email ? (
                      <span style={{ fontFamily: '"DM Mono", monospace', fontSize: 10.5, color: "#1A56DB" }}>
                        {lead.email}
                      </span>
                    ) : (
                      <span style={{ color: "#A8A6AE", fontStyle: "italic", fontSize: 12 }}>—</span>
                    )}
                  </td>

                  {/* Phone */}
                  <td style={{ padding: "9px 14px", borderBottom: "1px solid #FAFAF8", verticalAlign: "middle" }}>
                    {lead.phone ? (
                      <span style={{ fontFamily: '"DM Mono", monospace', fontSize: 10.5, color: "#6B6870" }}>
                        {lead.phone}
                      </span>
                    ) : (
                      <span style={{ color: "#A8A6AE", fontSize: 12 }}>—</span>
                    )}
                  </td>

                  {/* Company */}
                  <td style={{ padding: "9px 14px", borderBottom: "1px solid #FAFAF8", verticalAlign: "middle", fontSize: 12, fontWeight: 600, color: "#18171A" }}>
                    {lead.company}
                  </td>

                  {/* Source badge */}
                  <td style={{ padding: "9px 14px", borderBottom: "1px solid #FAFAF8", verticalAlign: "middle" }}>
                    <span
                      style={{
                        fontFamily: '"DM Mono", monospace',
                        fontSize: 9,
                        fontWeight: 600,
                        padding: "2px 6px",
                        borderRadius: 3,
                        background: src.bg,
                        color: src.color,
                        letterSpacing: "0.2px",
                      }}
                    >
                      {lead.source}
                    </span>
                  </td>

                  {/* Status badge */}
                  <td style={{ padding: "9px 14px", borderBottom: "1px solid #FAFAF8", verticalAlign: "middle" }}>
                    <span
                      data-testid={`status-${lead.id}`}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 3,
                        fontFamily: '"DM Mono", monospace',
                        fontSize: 9.5,
                        fontWeight: 600,
                        padding: "2px 6px",
                        borderRadius: 8,
                        background: st.bg,
                        color: st.color,
                      }}
                    >
                      <span
                        style={{
                          width: 4,
                          height: 4,
                          borderRadius: "50%",
                          background: st.color,
                          display: "inline-block",
                          flexShrink: 0,
                        }}
                      />
                      {lead.status}
                    </span>
                  </td>

                  {/* Added */}
                  <td style={{ padding: "9px 14px", borderBottom: "1px solid #FAFAF8", verticalAlign: "middle" }}>
                    <span style={{ fontFamily: '"DM Mono", monospace', fontSize: 10, color: "#A8A6AE" }}>
                      {lead.added}
                    </span>
                  </td>

                  {/* Pitch button */}
                  <td style={{ padding: "9px 14px", borderBottom: "1px solid #FAFAF8", verticalAlign: "middle" }}>
                    <button
                      data-testid={`btn-pitch-${lead.id}`}
                      onClick={() => {
                        const params = new URLSearchParams({
                          name: lead.name,
                          title: lead.title,
                          company: lead.company,
                          email: lead.email,
                        });
                        navigate(`/pitch?${params.toString()}`);
                      }}
                      style={{
                        background: "transparent",
                        border: "1px solid #E8E8E4",
                        color: "#1A56DB",
                        fontSize: 10,
                        fontWeight: 600,
                        padding: "3px 9px",
                        borderRadius: 5,
                        cursor: "pointer",
                        fontFamily: '"Cabinet Grotesk", sans-serif',
                        whiteSpace: "nowrap",
                      }}
                    >
                      ✉️ Pitch
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      )}
    </div>
  );
}
