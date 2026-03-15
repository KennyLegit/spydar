import { useState } from "react";

function GhostButton({
  children,
  testId,
}: {
  children: React.ReactNode;
  testId?: string;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      data-testid={testId}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "#F4F3EF" : "transparent",
        border: "1px solid #E8E8E4",
        color: "#6B6870",
        fontSize: 11,
        fontWeight: 600,
        padding: "5px 11px",
        borderRadius: 5,
        cursor: "pointer",
        fontFamily: '"Cabinet Grotesk", sans-serif',
        transition: "background 0.12s",
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </button>
  );
}

function DangerButton({
  children,
  testId,
}: {
  children: React.ReactNode;
  testId?: string;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      data-testid={testId}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "#FEE2E2" : "#FEF2F2",
        border: "1px solid #FECACA",
        color: "#DC2626",
        fontSize: 11,
        fontWeight: 600,
        padding: "5px 11px",
        borderRadius: 5,
        cursor: "pointer",
        fontFamily: '"Cabinet Grotesk", sans-serif',
        transition: "background 0.12s",
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </button>
  );
}

function Toggle({
  on,
  onToggle,
  testId,
}: {
  on: boolean;
  onToggle: () => void;
  testId?: string;
}) {
  return (
    <button
      data-testid={testId}
      role="switch"
      aria-checked={on}
      onClick={onToggle}
      style={{
        width: 36,
        height: 20,
        background: on ? "#1A56DB" : "#D4D3CE",
        borderRadius: 10,
        position: "relative",
        cursor: "pointer",
        transition: "background 0.2s",
        flexShrink: 0,
        border: "none",
        padding: 0,
      }}
    >
      <div
        style={{
          width: 14,
          height: 14,
          borderRadius: "50%",
          background: "#FFFFFF",
          position: "absolute",
          top: 3,
          left: 3,
          transform: on ? "translateX(16px)" : "translateX(0)",
          transition: "transform 0.2s",
          boxShadow: "0 1px 3px rgba(0,0,0,0.15)",
        }}
      />
    </button>
  );
}

function SectionHeading({
  children,
  color = "#18171A",
}: {
  children: React.ReactNode;
  color?: string;
}) {
  return (
    <div
      style={{
        fontSize: 13,
        fontWeight: 800,
        color,
        marginBottom: 14,
        paddingBottom: 9,
        borderBottom: "1px solid #E8E8E4",
        display: "flex",
        alignItems: "center",
        width: "100%",
        fontFamily: '"Cabinet Grotesk", sans-serif',
      }}
    >
      {children}
    </div>
  );
}

function SettingRow({
  label,
  sublabel,
  mono,
  right,
  isLast,
}: {
  label: string;
  sublabel: string;
  mono?: boolean;
  right: React.ReactNode;
  isLast?: boolean;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "11px 0",
        borderBottom: isLast ? "none" : "1px solid #E8E8E4",
        gap: 16,
      }}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: 12.5,
            fontWeight: 600,
            color: "#18171A",
            marginBottom: 2,
            fontFamily: '"Cabinet Grotesk", sans-serif',
          }}
        >
          {label}
        </div>
        <div
          style={{
            fontSize: 11,
            color: "#A8A6AE",
            fontFamily: mono ? '"DM Mono", monospace' : '"Cabinet Grotesk", sans-serif',
          }}
        >
          {sublabel}
        </div>
      </div>
      <div style={{ flexShrink: 0 }}>{right}</div>
    </div>
  );
}

export default function SettingsPage() {
  const [prefs, setPrefs] = useState({
    scrapeEmail: true,
    lowCredit: true,
    autoValidate: false,
    branding: false,
  });

  const togglePref = (key: keyof typeof prefs) =>
    setPrefs((p) => ({ ...p, [key]: !p[key] }));

  return (
    <div
      data-testid="page-settings"
      style={{
        flex: 1,
        overflowY: "auto",
        padding: "28px 36px",
        background: "#FAFAF8",
        fontFamily: '"Cabinet Grotesk", sans-serif',
      }}
    >
      {/* PAGE HEADER */}
      <div style={{ marginBottom: 22 }}>
        <h2
          style={{
            fontFamily: '"Cabinet Grotesk", sans-serif',
            fontSize: 19,
            fontWeight: 800,
            letterSpacing: "-0.3px",
            color: "#18171A",
            marginBottom: 4,
          }}
        >
          Settings
        </h2>
        <p style={{ fontSize: 12.5, color: "#6B6870", margin: 0 }}>
          Manage your account, preferences, and integrations.
        </p>
      </div>

      {/* SECTION 1 — PROFILE */}
      <div style={{ maxWidth: 540, marginBottom: 28 }}>
        <SectionHeading>Profile</SectionHeading>
        <SettingRow
          label="Full name"
          sublabel="Ade Johnson"
          right={<GhostButton testId="btn-edit-name">Edit</GhostButton>}
        />
        <SettingRow
          label="Email address"
          sublabel="ade@example.com"
          right={<GhostButton testId="btn-edit-email">Edit</GhostButton>}
        />
        <SettingRow
          label="Password"
          sublabel="Last changed 30 days ago"
          isLast
          right={<GhostButton testId="btn-change-password">Change</GhostButton>}
        />
      </div>

      {/* SECTION 2 — PREFERENCES */}
      <div style={{ maxWidth: 540, marginBottom: 28 }}>
        <SectionHeading>Preferences</SectionHeading>
        <SettingRow
          label="Email me when a scrape completes"
          sublabel="Get a summary email after each completed job"
          right={
            <Toggle
              testId="toggle-scrape-email"
              on={prefs.scrapeEmail}
              onToggle={() => togglePref("scrapeEmail")}
            />
          }
        />
        <SettingRow
          label="Low credit alerts"
          sublabel="Notify me when credits fall below 200"
          right={
            <Toggle
              testId="toggle-low-credit"
              on={prefs.lowCredit}
              onToggle={() => togglePref("lowCredit")}
            />
          }
        />
        <SettingRow
          label="Auto-validate emails after scrape"
          sublabel="Automatically validate every extracted email address"
          right={
            <Toggle
              testId="toggle-auto-validate"
              on={prefs.autoValidate}
              onToggle={() => togglePref("autoValidate")}
            />
          }
        />
        <SettingRow
          label="Show Spydar branding in exports"
          sublabel="Adds 'Powered by Spydar' footer to all exported CSV files"
          isLast
          right={
            <Toggle
              testId="toggle-branding"
              on={prefs.branding}
              onToggle={() => togglePref("branding")}
            />
          }
        />
      </div>

      {/* SECTION 3 — API ACCESS */}
      <div style={{ maxWidth: 540, marginBottom: 28 }}>
        <SectionHeading>
          API Access
          <span
            style={{
              fontSize: 9,
              fontWeight: 800,
              background: "#FFFBEB",
              color: "#D97706",
              padding: "2px 7px",
              borderRadius: 7,
              marginLeft: 6,
              fontFamily: '"Cabinet Grotesk", sans-serif',
            }}
          >
            Pro Plan
          </span>
        </SectionHeading>
        <SettingRow
          label="API Key"
          sublabel="spyd_••••••••••••••••4f2a"
          mono
          right={
            <div style={{ display: "flex", gap: 6 }}>
              <GhostButton testId="btn-reveal-key">Reveal</GhostButton>
              <GhostButton testId="btn-regen-key">Regenerate</GhostButton>
            </div>
          }
        />
        <SettingRow
          label="Webhook URL"
          sublabel="Not configured"
          isLast
          right={<GhostButton testId="btn-add-webhook">Add URL</GhostButton>}
        />
      </div>

      {/* SECTION 4 — DANGER ZONE */}
      <div style={{ maxWidth: 540, marginBottom: 28 }}>
        <SectionHeading color="#DC2626">Danger Zone</SectionHeading>
        <SettingRow
          label="Delete all leads"
          sublabel="Permanently delete all 847 stored contacts and businesses"
          right={<DangerButton testId="btn-delete-leads">Delete all</DangerButton>}
        />
        <SettingRow
          label="Close account"
          sublabel="Permanently delete your Spydar account and all associated data"
          isLast
          right={<DangerButton testId="btn-close-account">Close account</DangerButton>}
        />
      </div>
    </div>
  );
}
