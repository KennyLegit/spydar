import { useState, useRef, useEffect, useCallback } from "react";
import linkedinLogo from "@assets/linkedin_1773536770694.png";

type Message = {
  id: number;
  role: "user" | "assistant" | "thinking";
  text: string;
};

const promptCards = [
  {
    icon: "",
    imgSrc: linkedinLogo,
    title: "LinkedIn Lookup",
    description: "Get decision makers at Paystack",
    fill: "Get me the decision makers at Paystack with their emails",
  },
  {
    icon: "🗺️",
    title: "Google Maps",
    description: "Businesses in Victoria Island, Lagos",
    fill: "Find all businesses with phone numbers in Victoria Island Lagos",
  },
  {
    icon: "🌐",
    title: "Website Scrape",
    description: "Extract contacts from stripe.com",
    fill: "Scrape stripe.com for team members and contact information",
  },
  {
    icon: "👽",
    title: "Reddit Intel",
    description: "Find CRM pain points on Reddit",
    fill: "Search Reddit for posts about CRM frustration and pain points",
  },
];

const toolChips = [
  "🔗 LinkedIn",
  "🗺️ Maps",
  "🌐 Website",
  "👽 Reddit",
  "📸 Instagram",
  "🎵 TikTok",
  "✅ Validate Emails",
];

const mockResponses: Record<string, string> = {
  "🔗 LinkedIn": "✅ Found 23 decision makers at Paystack — including the Head of Growth, VP Engineering, and 3 Product Managers. Emails verified via LinkedIn + Hunter.io. Ready to export.",
  "🗺️ Maps": "✅ Scraped 78 businesses in Victoria Island — restaurants, law firms, and fintech offices. Phone numbers and addresses extracted. 12 have WhatsApp Business links.",
  "🌐 Website": "✅ Extracted 11 team members from stripe.com — engineering leads, partnerships, and support contacts. 9 emails found via pattern matching. Confidence: High.",
  "👽 Reddit": "✅ Found 41 relevant threads across r/CRM, r/sales, and r/entrepreneur from the last 30 days. Top pain points: pricing, data sync, and onboarding complexity.",
  "📸 Instagram": "✅ Discovered 52 profiles matching your search — 31 have email in bio, 14 link to websites with contact pages. Engagement rates range from 2–8%.",
  "🎵 TikTok": "✅ Found 29 creators posting about your niche — average 45K followers. DM links extracted for 18 accounts. Top hashtags: #b2bsales, #crm, #startups.",
  "✅ Validate Emails": "✅ Validated 1,240 emails — 1,089 deliverable (87.8%), 94 risky, 57 invalid. List cleaned and ready. Bounce rate estimated at < 3%.",
};

function PromptCard({
  icon,
  imgSrc,
  title,
  description,
  onClick,
}: {
  icon: string;
  imgSrc?: string;
  title: string;
  description: string;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      data-testid={`prompt-card-${title.toLowerCase().replace(/\s+/g, "-")}`}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: "13px 14px",
        background: "#FFFFFF",
        border: `1px solid ${hovered ? "#D4D3CE" : "#E8E8E4"}`,
        borderRadius: 8,
        textAlign: "left",
        cursor: "pointer",
        transition: "all 0.14s",
        fontFamily: '"Cabinet Grotesk", sans-serif',
        boxShadow: hovered ? "0 1px 4px rgba(0,0,0,0.06)" : "none",
        transform: hovered ? "translateY(-1px)" : "translateY(0)",
      }}
    >
      {imgSrc ? (
        <img
          src={imgSrc}
          alt={title}
          style={{ width: 17, height: 17, display: "block", marginBottom: 5, borderRadius: 3, objectFit: "contain" }}
        />
      ) : (
        <span style={{ fontSize: 17, display: "block", marginBottom: 5 }}>{icon}</span>
      )}
      <div style={{ fontSize: 12, fontWeight: 700, color: "#18171A", marginBottom: 2 }}>
        {title}
      </div>
      <div style={{ fontSize: 11, color: "#6B6870", lineHeight: 1.4 }}>
        {description}
      </div>
    </div>
  );
}

function WelcomeState({ onCardClick }: { onCardClick: (text: string) => void }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        padding: "48px 32px 32px",
        maxWidth: 560,
        margin: "0 auto",
        width: "100%",
      }}
    >
      <div
        style={{
          width: 52,
          height: 52,
          background: "#0F172A",
          borderRadius: 14,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 18,
          fontSize: 22,
          boxShadow: "0 8px 24px rgba(0,0,0,0.14)",
        }}
      >
        🕷
      </div>

      <h1
        style={{
          fontFamily: '"Cabinet Grotesk", sans-serif',
          fontSize: 24,
          fontWeight: 800,
          color: "#18171A",
          letterSpacing: -0.5,
          marginBottom: 8,
        }}
      >
        What do you want to find?
      </h1>

      <p
        style={{
          fontSize: 13,
          color: "#6B6870",
          lineHeight: 1.6,
          marginBottom: 28,
          fontWeight: 400,
          maxWidth: 440,
        }}
      >
        Type anything — a company name, LinkedIn URL, location, or hashtag.
        Spydar figures out the rest and extracts exactly what you need.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 8,
          width: "100%",
        }}
      >
        {promptCards.map((card) => (
          <PromptCard
            key={card.title}
            {...card}
            onClick={() => onCardClick(card.fill)}
          />
        ))}
      </div>
    </div>
  );
}

function ThinkingDots() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 5, padding: "2px 0" }}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          style={{
            width: 7,
            height: 7,
            borderRadius: "50%",
            background: "#A8A6AE",
            display: "inline-block",
            animation: `spydar-pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
          }}
        />
      ))}
      <style>{`
        @keyframes spydar-pulse {
          0%, 80%, 100% { transform: scale(0.7); opacity: 0.4; }
          40% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [showConversation, setShowConversation] = useState(false);
  const [activeChip, setActiveChip] = useState("🔗 LinkedIn");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const autoResize = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 110) + "px";
  }, []);

  const handleCardClick = (text: string) => {
    setInputValue(text);
    setShowConversation(true);
    setTimeout(() => {
      textareaRef.current?.focus();
      autoResize();
    }, 0);
  };

  const handleSend = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    const thinkingId = Date.now() + 1;
    const userMsg: Message = { id: Date.now(), role: "user", text: trimmed };
    const thinkingMsg: Message = { id: thinkingId, role: "thinking", text: "" };

    setMessages((prev) => [...prev, userMsg, thinkingMsg]);
    setShowConversation(true);
    setInputValue("");

    // Reset textarea height
    if (textareaRef.current) {
      textareaRef.current.style.height = "44px";
    }

    // Replace thinking with mock response after 1.5s
    setTimeout(() => {
      const mockText = mockResponses[activeChip] ??
        "✅ Search complete. I found relevant results based on your query. Leads have been extracted and are ready for export.";
      setMessages((prev) =>
        prev.map((m) =>
          m.id === thinkingId ? { ...m, role: "assistant", text: mockText } : m
        )
      );
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const isEmpty = messages.length === 0 && !showConversation;

  return (
    <div
      data-testid="page-chat"
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        background: "#FAFAF8",
        height: "100%",
      }}
    >
      {/* MESSAGES AREA */}
      <div
        data-testid="messages-area"
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "28px 36px",
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {isEmpty ? (
          <WelcomeState onCardClick={handleCardClick} />
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              style={{
                display: "flex",
                justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
              }}
            >
              <div
                style={{
                  maxWidth: "72%",
                  padding: "10px 14px",
                  borderRadius: msg.role === "user" ? "12px 12px 3px 12px" : "12px 12px 12px 3px",
                  background: msg.role === "user" ? "#0F172A" : "#FFFFFF",
                  color: msg.role === "user" ? "#FFFFFF" : "#18171A",
                  fontSize: 13,
                  lineHeight: 1.55,
                  border: msg.role !== "user" ? "1px solid #E8E8E4" : "none",
                  fontFamily: '"Cabinet Grotesk", sans-serif',
                }}
              >
                {msg.role === "thinking" ? <ThinkingDots /> : msg.text}
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* INPUT BAR */}
      <div
        data-testid="input-bar"
        style={{
          flexShrink: 0,
          background: "#FFFFFF",
          borderTop: "1px solid #E8E8E4",
          padding: "14px 36px 20px",
        }}
      >
        {/* SECTION 1: QUICK TOOL CHIPS */}
        <div
          data-testid="tool-chips"
          style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 9 }}
        >
          {toolChips.map((chip) => {
            const isActive = chip === activeChip;
            return (
              <button
                key={chip}
                data-testid={`chip-${chip.replace(/[^a-zA-Z]/g, "").toLowerCase()}`}
                onClick={() => setActiveChip(chip)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  padding: "4px 9px",
                  borderRadius: 14,
                  fontSize: 10.5,
                  fontWeight: 600,
                  fontFamily: '"Cabinet Grotesk", sans-serif',
                  cursor: "pointer",
                  border: `1px solid ${isActive ? "#0F172A" : "#E8E8E4"}`,
                  background: isActive ? "#0F172A" : "#FFFFFF",
                  color: isActive ? "#FFFFFF" : "#6B6870",
                  transition: "all 0.12s",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = "#F4F3EF";
                    e.currentTarget.style.borderColor = "#D4D3CE";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = "#FFFFFF";
                    e.currentTarget.style.borderColor = "#E8E8E4";
                  }
                }}
              >
                {chip}
              </button>
            );
          })}
        </div>

        {/* SECTION 2: INPUT ROW */}
        <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
          <textarea
            ref={textareaRef}
            data-testid="chat-input"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              autoResize();
            }}
            onInput={autoResize}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Paste a URL or describe what you want to find..."
            rows={1}
            style={{
              flex: 1,
              background: isFocused ? "#FFFFFF" : "#F4F3EF",
              border: `1px solid ${isFocused ? "#1A56DB" : "#E8E8E4"}`,
              borderRadius: 8,
              padding: "10px 14px",
              fontSize: 13,
              fontFamily: '"Cabinet Grotesk", sans-serif',
              color: "#18171A",
              resize: "none",
              minHeight: 44,
              maxHeight: 110,
              outline: "none",
              lineHeight: 1.5,
              transition: "border-color 0.14s, background 0.14s",
            }}
          />
          <button
            data-testid="btn-send"
            onClick={handleSend}
            style={{
              width: 42,
              height: 42,
              background: "#0F172A",
              border: "none",
              borderRadius: 8,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 15,
              color: "#FFFFFF",
              transition: "background 0.12s",
              flexShrink: 0,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#1A56DB")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#0F172A")}
          >
            ➤
          </button>
        </div>

        {/* HINT LINE */}
        <div
          style={{
            fontSize: 10,
            color: "#A8A6AE",
            marginTop: 7,
            fontFamily: '"Cabinet Grotesk", sans-serif',
          }}
        >
          Enter to send  ·  Shift+Enter for new line  ·  Paste any URL directly
        </div>
      </div>
    </div>
  );
}
