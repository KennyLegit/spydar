import { useState } from "react";

type ValidatorStatus = "Valid" | "Risky" | "Invalid";
type MethodType = "LinkedIn" | "Website" | "Uploaded";

type ValidatedLead = {
  id: number;
  email: string;
  name: string;
  company: string;
  method: MethodType;
  status: ValidatorStatus;
  checked: string;
};

const statusConfig: Record<ValidatorStatus, { bg: string; color: string }> = {
  Valid:   { bg: "#ECFDF5", color: "#059669" },
  Risky:   { bg: "#FFFBEB", color: "#D97706" },
  Invalid: { bg: "#FEF2F2", color: "#DC2626" },
};

const methodConfig: Record<MethodType, { bg: string; color: string }> = {
  LinkedIn: { bg: "#DBEAFE", color: "#1E40AF" },
  Website:  { bg: "#EDE9FE", color: "#5B21B6" },
  Uploaded: { bg: "#F4F3EF", color: "#6B6870" },
};

const sampleLeads: ValidatedLead[] = [
  { id: 1, email: "gb@flutterwave.com",        name: "Olugbenga Agboola", company: "Flutterwave", method: "LinkedIn", status: "Valid",   checked: "2h ago" },
  { id: 2, email: "m.diallo@flutterwave.com",  name: "Mamadou Diallo",    company: "Flutterwave", method: "LinkedIn", status: "Valid",   checked: "2h ago" },
  { id: 3, email: "j.akintunde@moove.io",      name: "James Akintunde",   company: "Moove Africa", method: "Website", status: "Valid",   checked: "5h ago" },
  { id: 4, email: "nadia@paystack.com",         name: "Nadia Kamara",      company: "Paystack",    method: "LinkedIn", status: "Risky",   checked: "1d ago" },
  { id: 5, email: "emeka.lawal@kuda.com",       name: "Emeka Lawal",       company: "Kuda Bank",   method: "Uploaded", status: "Invalid", checked: "2d ago" },
];

const filterChips = ["All (1,240)", "✓ Valid", "⚠ Risky", "✗ Invalid"];

export default function ValidatorPage() {
  const [activeFilter, setActiveFilter] = useState("All (1,240)");
  const [exportHovered, setExportHovered] = useState(false);
  const [importHovered, setImportHovered] = useState(false);
  const [validateHovered, setValidateHovered] = useState(false);

  return (
    <div
      data-testid="page-validator"
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        background: "#FAFAF8",
        fontFamily: '"Cabinet Grotesk", sans-serif',
      }}
    >
      {/* SUMMARY BAR */}
      <div
        data-testid="summary-bar"
        style={{
          flexShrink: 0,
          padding: "12px 20px",
          background: "#FFFFFF",
          borderBottom: "1px solid #E8E8E4",
          display: "flex",
          alignItems: "center",
          gap: 16,
        }}
      >
        {/* Stats pills */}
        <div style={{ display: "flex", alignItems: "center", gap: 16, flex: 1 }}>
          <span style={{ fontFamily: '"DM Mono", monospace', fontSize: 11, color: "#6B6870" }}>
            1,240 total
          </span>
          <span style={{ fontFamily: '"DM Mono", monospace', fontSize: 11, color: "#059669", fontWeight: 600 }}>
            ✓ 1,089 valid
          </span>
          <span style={{ fontFamily: '"DM Mono", monospace', fontSize: 11, color: "#D97706", fontWeight: 600 }}>
            ⚠ 94 risky
          </span>
          <span style={{ fontFamily: '"DM Mono", monospace', fontSize: 11, color: "#DC2626", fontWeight: 600 }}>
            ✗ 57 invalid
          </span>
        </div>

        {/* Action buttons */}
        <div style={{ display: "flex", gap: 7 }}>
          <button
            data-testid="btn-import"
            onMouseEnter={() => setImportHovered(true)}
            onMouseLeave={() => setImportHovered(false)}
            style={{
              background: importHovered ? "#F4F3EF" : "transparent",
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
            ↑ Import list
          </button>
          <button
            data-testid="btn-validate-all"
            onMouseEnter={() => setValidateHovered(true)}
            onMouseLeave={() => setValidateHovered(false)}
            style={{
              background: validateHovered ? "#1247C0" : "#1A56DB",
              border: "none",
              color: "#FFFFFF",
              fontSize: 11,
              fontWeight: 600,
              padding: "5px 11px",
              borderRadius: 5,
              cursor: "pointer",
              fontFamily: '"Cabinet Grotesk", sans-serif',
              transition: "background 0.12s",
            }}
          >
            ▶ Validate all
          </button>
        </div>
      </div>

      {/* DESCRIPTION HINT */}
      <div
        style={{
          flexShrink: 0,
          padding: "5px 20px 7px",
          background: "#FAFAF8",
          borderBottom: "1px solid #E8E8E4",
          fontSize: 10.5,
          color: "#A8A6AE",
          fontFamily: '"Cabinet Grotesk", sans-serif',
        }}
      >
        One email per line. Bulk validate up to 1,500 emails at once on your Growth plan. Works for leads from LinkedIn, Maps, TikTok, Instagram, and any scrape source.
      </div>

      {/* STICKY TOOLBAR */}
      <div
        data-testid="toolbar-validator"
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
          data-testid="input-search-validator"
          className="validator-search"
          type="text"
          placeholder="🔍  Search by email, name, company..."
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

        {/* Right: Export */}
        <div style={{ marginLeft: "auto" }}>
          <button
            data-testid="btn-export"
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

      {/* SCROLLABLE TABLE */}
      <div
        data-testid="table-validator"
        style={{ flex: 1, overflowY: "auto", overflowX: "auto" }}
      >
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 680 }}>
          <thead>
            <tr>
              {/* Checkbox header */}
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
              {["Email", "Name", "Company", "Method", "Status", "Checked"].map((col) => (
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
            {sampleLeads.map((lead) => {
              const st = statusConfig[lead.status];
              const mt = methodConfig[lead.method];

              return (
                <tr
                  key={lead.id}
                  data-testid={`lead-row-${lead.id}`}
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

                  {/* Email */}
                  <td style={{ padding: "9px 14px", borderBottom: "1px solid #FAFAF8", verticalAlign: "middle" }}>
                    <span style={{ fontFamily: '"DM Mono", monospace', fontSize: 10.5, color: "#1A56DB" }}>
                      {lead.email}
                    </span>
                  </td>

                  {/* Name */}
                  <td style={{ padding: "9px 14px", borderBottom: "1px solid #FAFAF8", verticalAlign: "middle", fontSize: 12, fontWeight: 600, color: "#18171A" }}>
                    {lead.name}
                  </td>

                  {/* Company */}
                  <td style={{ padding: "9px 14px", borderBottom: "1px solid #FAFAF8", verticalAlign: "middle", fontSize: 12, fontWeight: 600, color: "#18171A" }}>
                    {lead.company}
                  </td>

                  {/* Method badge */}
                  <td style={{ padding: "9px 14px", borderBottom: "1px solid #FAFAF8", verticalAlign: "middle" }}>
                    <span
                      style={{
                        fontFamily: '"DM Mono", monospace',
                        fontSize: 9,
                        fontWeight: 600,
                        padding: "2px 6px",
                        borderRadius: 3,
                        background: mt.bg,
                        color: mt.color,
                        letterSpacing: "0.2px",
                      }}
                    >
                      {lead.method}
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

                  {/* Checked */}
                  <td style={{ padding: "9px 14px", borderBottom: "1px solid #FAFAF8", verticalAlign: "middle" }}>
                    <span style={{ fontFamily: '"DM Mono", monospace', fontSize: 10, color: "#A8A6AE" }}>
                      {lead.checked}
                    </span>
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
