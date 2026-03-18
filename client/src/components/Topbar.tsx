import { useLocation, Link } from "wouter";

type PageMeta = {
  title: string;
  subtitle?: string;
};

const pageMeta: Record<string, PageMeta> = {
  "/": { title: "Ask Spydar", subtitle: "— just describe what you want to find" },
  "/dashboard": { title: "Dashboard" },
  "/leads": { title: "My Leads", subtitle: "— 847 contacts saved" },
  "/validator": { title: "Email Validator" },
  "/pricing": { title: "Plans & Billing" },
  "/notifications": { title: "Notifications", subtitle: "— 3 unread" },
  "/settings": { title: "Settings" },
  "/pitch": { title: "Pitch Emails", subtitle: "— AI-written cold outreach" },
};

export default function Topbar() {
  const [location] = useLocation();
  const meta = pageMeta[location] ?? { title: "Spydar" };

  return (
    <div
      data-testid="topbar"
      style={{
        height: 50,
        flexShrink: 0,
        backgroundColor: "#FFFFFF",
        borderBottom: "1px solid #E8E8E4",
        display: "flex",
        alignItems: "center",
        padding: "0 24px",
        gap: 12,
      }}
    >
      {/* LEFT: Page title */}
      <div style={{ flex: 1, display: "flex", alignItems: "baseline", gap: 6 }}>
        <span
          data-testid="topbar-title"
          style={{
            fontFamily: '"Cabinet Grotesk", sans-serif',
            fontSize: 14,
            fontWeight: 700,
            color: "#18171A",
            lineHeight: 1,
          }}
        >
          {meta.title}
        </span>
        {meta.subtitle && (
          <span
            data-testid="topbar-subtitle"
            style={{
              fontFamily: '"Cabinet Grotesk", sans-serif',
              fontSize: 12,
              fontWeight: 400,
              color: "#A8A6AE",
              lineHeight: 1,
            }}
          >
            {meta.subtitle}
          </span>
        )}
      </div>

      {/* RIGHT: Action buttons */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <TopupButton />
        <NewSearchButton />
      </div>
    </div>
  );
}

function TopupButton() {
  return (
    <Link href="/pricing" style={{ textDecoration: "none" }}>
      <button
        data-testid="btn-topup"
        style={{
          fontFamily: '"Cabinet Grotesk", sans-serif',
          fontSize: 12,
          fontWeight: 600,
          color: "#6B6870",
          backgroundColor: "transparent",
          border: "1px solid #E8E8E4",
          padding: "6px 12px",
          borderRadius: 5,
          cursor: "pointer",
          transition: "background 0.12s, border-color 0.12s",
          lineHeight: 1,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "#F4F3EF";
          e.currentTarget.style.borderColor = "#D4D3CE";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "transparent";
          e.currentTarget.style.borderColor = "#E8E8E4";
        }}
      >
        ⚡ Top up
      </button>
    </Link>
  );
}

function NewSearchButton() {
  return (
    <Link href="/" style={{ textDecoration: "none" }}>
      <button
        data-testid="btn-new-search"
        style={{
          fontFamily: '"Cabinet Grotesk", sans-serif',
          fontSize: 12,
          fontWeight: 600,
          color: "#FFFFFF",
          backgroundColor: "#0F172A",
          border: "none",
          padding: "6px 12px",
          borderRadius: 5,
          cursor: "pointer",
          transition: "background 0.12s",
          lineHeight: 1,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "#1E293B";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "#0F172A";
        }}
      >
        + New search
      </button>
    </Link>
  );
}
