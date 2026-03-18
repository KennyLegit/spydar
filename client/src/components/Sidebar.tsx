import { useState, useEffect } from "react";
import { useLocation, Link } from "wouter";

type NavItemData = {
  icon: string;
  label: string;
  path: string;
  badge?: string;
  badgeStyle?: "default" | "accent";
};

const navMain: NavItemData[] = [
  { icon: "💬", label: "Ask Spydar", path: "/" },
  { icon: "⊞", label: "Dashboard", path: "/dashboard" },
  { icon: "👥", label: "My Leads", path: "/leads", badge: "847", badgeStyle: "default" as const },
  { icon: "✅", label: "Email Validator", path: "/validator" },
  { icon: "✉️", label: "Pitch Emails", path: "/pitch" },
];

const navAccount = [
  { icon: "💳", label: "Plans & Billing", path: "/pricing" },
  { icon: "🔔", label: "Notifications", path: "/notifications", badge: "3", badgeStyle: "accent" as const },
  { icon: "⚙", label: "Settings", path: "/settings" },
];

const recentSessions = [
  { title: "Fintech CEOs in Lagos", meta: ["LinkedIn", "34 leads", "2h ago"], active: true },
  { title: "Dentists, Victoria Island", meta: ["Maps", "78 biz", "5h ago"], active: false },
  { title: "#saas founders Instagram", meta: ["Instagram", "52 profiles", "1d ago"], active: false },
  { title: "stripe.com decision makers", meta: ["Website", "11 contacts", "2d ago"], active: false },
  { title: "Reddit — CRM pain points", meta: ["Reddit", "41 threads", "3d ago"], active: false },
];

function NavItem({ icon, label, path, badge, badgeStyle, currentPath }: {
  icon: string;
  label: string;
  path: string;
  badge?: string;
  badgeStyle?: "default" | "accent";
  currentPath: string;
}) {
  const isActive = currentPath === path;

  return (
    <Link href={path}>
      <div
        data-testid={`nav-item-${path.replace("/", "") || "chat"}`}
        style={{
          display: "flex",
          alignItems: "center",
          padding: "7px 10px",
          borderRadius: 5,
          cursor: "pointer",
          marginBottom: 1,
          transition: "all 0.12s",
          background: isActive ? "rgba(26,86,219,0.18)" : "transparent",
          borderLeft: isActive ? "2px solid #1A56DB" : "2px solid transparent",
          marginLeft: isActive ? -2 : 0,
        }}
        onMouseEnter={(e) => {
          if (!isActive) e.currentTarget.style.background = "rgba(255,255,255,0.06)";
        }}
        onMouseLeave={(e) => {
          if (!isActive) e.currentTarget.style.background = "transparent";
        }}
      >
        <div style={{
          fontSize: 16,
          width: 18,
          textAlign: "center",
          opacity: isActive ? 1 : 0.5,
          flexShrink: 0,
        }}>
          {icon}
        </div>
        <span style={{
          fontSize: 12.5,
          color: isActive ? "#FFFFFF" : "rgba(255,255,255,0.65)",
          fontWeight: isActive ? 600 : 500,
          flex: 1,
          marginLeft: 8,
        }}>
          {label}
        </span>
        {badge && (
          <span style={{
            fontFamily: '"DM Mono", monospace',
            fontSize: 9,
            background: badgeStyle === "accent" ? "#1A56DB" : "rgba(255,255,255,0.1)",
            color: badgeStyle === "accent" ? "#FFFFFF" : "rgba(255,255,255,0.5)",
            padding: "2px 6px",
            borderRadius: 8,
          }}>
            {badge}
          </span>
        )}
      </div>
    </Link>
  );
}

function SectionLabel({ children }: { children: string }) {
  return (
    <div style={{
      fontFamily: '"DM Mono", monospace',
      fontSize: 9,
      textTransform: "uppercase",
      letterSpacing: 1,
      color: "rgba(255,255,255,0.22)",
      fontWeight: 700,
      padding: "8px 10px 4px",
    }}>
      {children}
    </div>
  );
}

function MetaDot() {
  return (
    <span style={{
      width: 3,
      height: 3,
      borderRadius: "50%",
      backgroundColor: "rgba(255,255,255,0.18)",
      flexShrink: 0,
    }} />
  );
}

export default function Sidebar() {
  const [location] = useLocation();
  const [creditBarWidth, setCreditBarWidth] = useState("0%");

  useEffect(() => {
    const t = setTimeout(() => setCreditBarWidth("59%"), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      data-testid="sidebar"
      style={{
        height: "100%",
        width: 220,
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#0F172A",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.025) 1px, transparent 0)",
        backgroundSize: "22px 22px",
        pointerEvents: "none",
        zIndex: 0,
      }} />

      <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", height: "100%" }}>

        {/* ZONE 1: LOGO BAR */}
        <div style={{
          display: "flex",
          alignItems: "center",
          padding: "18px 16px",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
        }}>
          <div style={{
            width: 28,
            height: 28,
            backgroundColor: "#1A56DB",
            borderRadius: 7,
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 14,
          }}>
            🕷
          </div>
          <span style={{
            fontFamily: '"Cabinet Grotesk", sans-serif',
            fontSize: 16,
            fontWeight: 800,
            color: "#FFFFFF",
            letterSpacing: -0.3,
            marginLeft: 9,
          }}>
            Spydar
          </span>
          <span style={{
            fontFamily: '"DM Mono", monospace',
            fontSize: 9,
            color: "rgba(255,255,255,0.28)",
            marginLeft: "auto",
          }}>
            v1.0
          </span>
        </div>

        {/* ZONE 2: CREDITS PILL */}
        <Link href="/pricing" style={{ textDecoration: "none", display: "block", margin: 12 }}>
        <div
          data-testid="credits-pill"
          style={{
            padding: 10,
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 8,
            cursor: "pointer",
            transition: "background 0.12s",
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.08)"}
          onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.05)"}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{
              fontFamily: '"DM Mono", monospace',
              fontSize: 10,
              color: "rgba(255,255,255,0.38)",
              textTransform: "uppercase",
              letterSpacing: 0.6,
              fontWeight: 600,
            }}>
              CREDITS
            </span>
            <span style={{
              fontFamily: '"DM Mono", monospace',
              fontSize: 12,
              color: "#FFFFFF",
              fontWeight: 500,
            }}>
              1,240
            </span>
          </div>
          <div style={{
            height: 2,
            background: "rgba(255,255,255,0.1)",
            borderRadius: 1,
            marginTop: 7,
          }}>
            <div style={{
              width: creditBarWidth,
              height: "100%",
              background: "linear-gradient(to right, #1A56DB, #60A5FA)",
              borderRadius: 1,
              transition: "width 0.6s ease",
            }} />
          </div>
          <div style={{
            fontFamily: '"DM Mono", monospace',
            fontSize: 10,
            color: "rgba(255,255,255,0.32)",
            marginTop: 5,
          }}>
            Growth Plan  ·  3,000 / month
          </div>
        </div>
        </Link>

        {/* ZONE 3: NAVIGATION */}
        <div style={{ padding: "0 8px" }}>
          <SectionLabel>MAIN</SectionLabel>
          {navMain.map((item) => (
            <NavItem key={item.path} {...item} currentPath={location} />
          ))}

          <div style={{
            height: 1,
            backgroundColor: "rgba(255,255,255,0.06)",
            margin: "6px 4px",
          }} />

          <SectionLabel>ACCOUNT</SectionLabel>
          {navAccount.map((item) => (
            <NavItem key={item.path} {...item} currentPath={location} />
          ))}
        </div>

        {/* ZONE 4: RECENT SESSIONS */}
        <div style={{ flex: 1, overflowY: "auto", padding: "0 8px 8px" }}>
          <SectionLabel>RECENT</SectionLabel>
          {recentSessions.map((session, idx) => (
            <div
              key={idx}
              data-testid={`session-item-${idx}`}
              style={{
                padding: "7px 10px",
                borderRadius: 5,
                cursor: "pointer",
                marginBottom: 2,
                borderLeft: session.active ? "2px solid #1A56DB" : "2px solid transparent",
                background: session.active ? "rgba(255,255,255,0.06)" : "transparent",
                transition: "all 0.12s",
              }}
              onMouseEnter={(e) => {
                if (!session.active) {
                  e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                  e.currentTarget.style.borderLeftColor = "rgba(255,255,255,0.1)";
                }
              }}
              onMouseLeave={(e) => {
                if (!session.active) {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.borderLeftColor = "transparent";
                }
              }}
            >
              <div style={{
                fontSize: 11.5,
                color: "rgba(255,255,255,0.72)",
                fontWeight: 500,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                marginBottom: 2,
              }}>
                {session.title}
              </div>
              <div style={{
                fontSize: 10,
                color: "rgba(255,255,255,0.28)",
                display: "flex",
                gap: 5,
                alignItems: "center",
              }}>
                {session.meta.map((part, i) => (
                  <span key={i} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                    {i > 0 && <MetaDot />}
                    {part}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* ZONE 5: USER PROFILE */}
        <Link href="/settings" style={{ textDecoration: "none", display: "block" }}>
        <div
          data-testid="user-profile"
          style={{
            display: "flex",
            alignItems: "center",
            padding: "12px 14px",
            borderTop: "1px solid rgba(255,255,255,0.07)",
            cursor: "pointer",
            transition: "background 0.12s",
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.05)"}
          onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
        >
          <div style={{
            width: 26,
            height: 26,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #1A56DB, #60A5FA)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 10,
            fontWeight: 800,
            color: "#FFFFFF",
            flexShrink: 0,
          }}>
            AJ
          </div>
          <div style={{ flex: 1, minWidth: 0, marginLeft: 9 }}>
            <div style={{
              fontSize: 12,
              fontWeight: 600,
              color: "rgba(255,255,255,0.8)",
            }}>
              Ade Johnson
            </div>
            <div style={{
              fontSize: 10,
              color: "rgba(255,255,255,0.3)",
            }}>
              Growth · $29/mo
            </div>
          </div>
          <span style={{
            fontSize: 13,
            color: "rgba(255,255,255,0.28)",
          }}>
            ⚙
          </span>
        </div>
        </Link>
      </div>
    </div>
  );
}
