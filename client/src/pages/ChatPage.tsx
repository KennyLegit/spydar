import { useState, useRef, useEffect } from "react";
import linkedinLogo from "@assets/linkedin_1773536770694.png";

type Message = {
  id: number;
  role: "user" | "assistant";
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
            icon={card.icon}
            title={card.title}
            description={card.description}
            onClick={() => onCardClick(card.fill)}
          />
        ))}
      </div>
    </div>
  );
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [showConversation, setShowConversation] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleCardClick = (text: string) => {
    setInputValue(text);
    setShowConversation(true);
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const handleSend = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    const userMsg: Message = { id: Date.now(), role: "user", text: trimmed };
    const assistantMsg: Message = {
      id: Date.now() + 1,
      role: "assistant",
      text: "⚙️ Searching… I'm scanning sources and extracting leads for you. Results will appear here shortly.",
    };

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    setShowConversation(true);
    setInputValue("");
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
                  border: msg.role === "assistant" ? "1px solid #E8E8E4" : "none",
                  fontFamily: '"Cabinet Grotesk", sans-serif',
                }}
              >
                {msg.text}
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
          padding: "10px 24px",
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <textarea
          ref={inputRef}
          data-testid="chat-input"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search anything — companies, people, websites, hashtags..."
          rows={1}
          style={{
            flex: 1,
            border: "none",
            outline: "none",
            fontSize: 13,
            color: "#18171A",
            resize: "none",
            background: "transparent",
            fontFamily: '"Cabinet Grotesk", sans-serif',
            lineHeight: 1.5,
            padding: "6px 0",
          }}
        />
        <button
          data-testid="btn-send"
          onClick={handleSend}
          style={{
            width: 32,
            height: 32,
            borderRadius: "50%",
            background: "#0F172A",
            border: "none",
            color: "#FFFFFF",
            fontSize: 15,
            cursor: "pointer",
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "background 0.12s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#1E293B")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "#0F172A")}
        >
          →
        </button>
      </div>
    </div>
  );
}
