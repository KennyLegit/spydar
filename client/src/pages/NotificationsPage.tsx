import { useState } from "react";

type Notification = {
  id: number;
  unread: boolean;
  icon: string;
  iconBg: string;
  title: string;
  description: string;
  time: string;
};

const initialNotifications: Notification[] = [
  {
    id: 1,
    unread: true,
    icon: "✅",
    iconBg: "#ECFDF5",
    title: "Scrape complete — Flutterwave Decision Makers",
    description: "34 contacts found · 28 emails verified · 5 credits used",
    time: "2h ago",
  },
  {
    id: 2,
    unread: true,
    icon: "⚡",
    iconBg: "#FFFBEB",
    title: "Credits running low",
    description: "You have 1,240 credits left this month. Top up to keep Spydar running.",
    time: "4h ago",
  },
  {
    id: 3,
    unread: true,
    icon: "🔗",
    iconBg: "#EEF3FF",
    title: "Scheduled scrape ran — Dentists Lagos",
    description: "Weekly scrape returned 12 new businesses not yet in your leads list.",
    time: "1d ago",
  },
  {
    id: 4,
    unread: false,
    icon: "💳",
    iconBg: "#F4F3EF",
    title: "Payment successful — Growth Plan",
    description: "$29.00 charged successfully · 8,000 credits added to your account.",
    time: "10d ago",
  },
  {
    id: 5,
    unread: false,
    icon: "🕷",
    iconBg: "#F5F3FF",
    title: "Welcome to Spydar!",
    description: "Your account is set up and ready. You have 100 free credits. Try asking anything.",
    time: "30d ago",
  },
];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [markAllHovered, setMarkAllHovered] = useState(false);

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const handleRowClick = (id: number) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
    );
  };

  return (
    <div
      data-testid="page-notifications"
      style={{
        flex: 1,
        overflowY: "auto",
        padding: "20px 28px",
        background: "#FAFAF8",
        fontFamily: '"Cabinet Grotesk", sans-serif',
      }}
    >
      {/* PAGE HEADER ROW */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 18,
        }}
      >
        <h2
          style={{
            fontFamily: '"Cabinet Grotesk", sans-serif',
            fontSize: 18,
            fontWeight: 800,
            color: "#18171A",
            margin: 0,
          }}
        >
          Notifications
        </h2>
        <button
          data-testid="btn-mark-all-read"
          onClick={handleMarkAllRead}
          onMouseEnter={() => setMarkAllHovered(true)}
          onMouseLeave={() => setMarkAllHovered(false)}
          style={{
            background: markAllHovered ? "#F4F3EF" : "transparent",
            border: "1px solid #E8E8E4",
            color: "#6B6870",
            fontSize: 11,
            fontWeight: 600,
            padding: "4px 11px",
            borderRadius: 5,
            cursor: "pointer",
            fontFamily: '"Cabinet Grotesk", sans-serif',
            transition: "background 0.12s",
          }}
        >
          Mark all read
        </button>
      </div>

      {/* EMPTY STATE */}
      {notifications.length === 0 && (
        <div
          data-testid="notifications-empty"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            padding: "80px 40px",
          }}
        >
          <div style={{ fontSize: 48, color: "#D4D3CE", marginBottom: 16, lineHeight: 1 }}>🔔</div>
          <div
            style={{
              fontFamily: '"Cabinet Grotesk", sans-serif',
              fontSize: 16,
              fontWeight: 800,
              color: "#18171A",
              marginBottom: 6,
            }}
          >
            All caught up!
          </div>
          <div
            style={{
              fontSize: 13,
              color: "#6B6870",
              fontFamily: '"Cabinet Grotesk", sans-serif',
              lineHeight: 1.5,
            }}
          >
            No new notifications. Spydar will let you know when something happens.
          </div>
        </div>
      )}

      {/* NOTIFICATION ROWS */}
      <div>
        {notifications.map((notif, i) => {
          const isLast = i === notifications.length - 1;
          const isHovered = hoveredId === notif.id;

          return (
            <div
              key={notif.id}
              data-testid={`notif-row-${notif.id}`}
              onClick={() => handleRowClick(notif.id)}
              onMouseEnter={() => setHoveredId(notif.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                display: "flex",
                gap: 11,
                padding: "13px 28px",
                borderBottom: isLast ? "none" : "1px solid #E8E8E4",
                cursor: "pointer",
                alignItems: "flex-start",
                background: isHovered ? "#F4F3EF" : "transparent",
                margin: "0 -28px",
                transition: "background 0.1s",
              }}
            >
              {/* Unread indicator */}
              <div
                data-testid={notif.unread ? `dot-unread-${notif.id}` : `dot-read-${notif.id}`}
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: notif.unread ? "#1A56DB" : "transparent",
                  flexShrink: 0,
                  marginTop: 5,
                }}
              />

              {/* Icon box */}
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  background: notif.iconBg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 15,
                  flexShrink: 0,
                }}
              >
                {notif.icon}
              </div>

              {/* Text area */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontSize: 12.5,
                    fontWeight: notif.unread ? 700 : 500,
                    color: "#18171A",
                    marginBottom: 2,
                  }}
                >
                  {notif.title}
                </div>
                <div
                  style={{
                    fontSize: 11.5,
                    color: "#6B6870",
                    lineHeight: 1.5,
                  }}
                >
                  {notif.description}
                </div>
              </div>

              {/* Time */}
              <div
                style={{
                  fontFamily: '"DM Mono", monospace',
                  fontSize: 10,
                  color: "#A8A6AE",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                  marginTop: 2,
                }}
              >
                {notif.time}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
