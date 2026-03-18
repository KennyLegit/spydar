import { useState, useRef, useEffect, useCallback } from "react";

type PitchLead = {
  id: number;
  initials: string;
  avatarColor: string;
  name: string;
  title: string;
  company: string;
  email: string;
};

type PitchMsg = {
  id: number;
  role: "user" | "assistant" | "thinking";
  text: string;
};

type EmailCard = {
  id: number;
  type: "cold" | "followup";
  recipient: string;
  subject: string;
  body: string;
};

type Draft = {
  id: number;
  recipient: string;
  type: "cold" | "followup";
  subject: string;
  sent: boolean;
};

const pitchLeads: PitchLead[] = [
  { id: 1, initials: "OA", avatarColor: "#1A56DB", name: "Olugbenga Agboola", company: "Flutterwave", title: "CEO & Co-founder", email: "gb@flutterwave.com" },
  { id: 2, initials: "MD", avatarColor: "#059669", name: "Mamadou Diallo", company: "Flutterwave", title: "VP West Africa", email: "m.diallo@flutterwave.com" },
  { id: 3, initials: "JA", avatarColor: "#D97706", name: "James Akintunde", company: "Moove Africa", title: "Head of Marketing", email: "j.akintunde@moove.io" },
  { id: 4, initials: "NK", avatarColor: "#7C3AED", name: "Nadia Kamara", company: "Paystack", title: "Co-founder & COO", email: "nadia@paystack.com" },
  { id: 5, initials: "EL", avatarColor: "#DC2626", name: "Emeka Lawal", company: "Kuda Bank", title: "Director of Sales", email: "" },
];

const pitchTypes = ["💼 Job App", "🚀 Product", "🏢 Agency", "🔍 Pain Point"];

const starterPrompts = [
  "I want to apply for their Head of Growth role",
  "I built a tool that solves their outreach problem",
  "I noticed a pain point in their checkout flow",
  "I want to pitch my design agency",
];

function initRecipientFromUrl(): PitchLead | null {
  const params = new URLSearchParams(window.location.search);
  const name = params.get("name");
  if (!name) return null;
  return {
    id: 0,
    initials: name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase(),
    avatarColor: "#1A56DB",
    name,
    title: params.get("title") || "",
    company: params.get("company") || "",
    email: params.get("email") || "",
  };
}

function generateEmails(recipient: PitchLead | null, pitchType: string): EmailCard[] {
  const first = recipient ? recipient.name.split(" ")[0] : "there";
  const co = recipient ? recipient.company : "your company";
  return [
    {
      id: Date.now(),
      type: "cold",
      recipient: recipient?.name || "Unknown",
      subject: `Quick question — ${co} + [Your Company]`,
      body: `Hi ${first},\n\nI came across ${co} while researching high-growth companies in your space — the work your team is doing is genuinely impressive.\n\nI'm reaching out because I've built something that directly addresses a challenge companies at ${co}'s stage often face: finding and connecting with the right decision makers without wasting weeks on cold lists.\n\nWould you be open to a 15-minute call this week? I think there's a real fit here.\n\nBest,\n[Your Name]`,
    },
    {
      id: Date.now() + 1,
      type: "followup",
      recipient: recipient?.name || "Unknown",
      subject: `Re: Quick question — ${co} + [Your Company]`,
      body: `Hi ${first},\n\nFollowing up on my note from earlier in case it got buried.\n\nI'll keep this brief: we've helped 3 similar companies reduce their outreach time by 60% in the first month. I think ${co} could see similar results.\n\nHappy to send a quick 2-minute demo video if that's easier than a call. No pressure either way.\n\nBest,\n[Your Name]`,
    },
  ];
}

export default function PitchPage() {
  const [selectedRecipient, setSelectedRecipient] = useState<PitchLead | null>(initRecipientFromUrl);
  const [activePitchType, setActivePitchType] = useState("🚀 Product");
  const [messages, setMessages] = useState<PitchMsg[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [emailCards, setEmailCards] = useState<EmailCard[]>([]);
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [expandedCards, setExpandedCards] = useState<Set<number>>(new Set());
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [hoveredLeadId, setHoveredLeadId] = useState<number | null>(null);
  const [hoveredPrompt, setHoveredPrompt] = useState<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const autoResize = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 110) + "px";
  }, []);

  const handleSend = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    const thinkingId = Date.now() + 1;
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), role: "user", text: trimmed },
      { id: thinkingId, role: "thinking", text: "" },
    ]);
    setInputValue("");
    if (textareaRef.current) textareaRef.current.style.height = "44px";

    setTimeout(() => {
      const first = selectedRecipient ? selectedRecipient.name.split(" ")[0] : "them";
      const co = selectedRecipient ? selectedRecipient.company : "their company";
      const newCards = generateEmails(selectedRecipient, activePitchType);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === thinkingId
            ? { ...m, role: "assistant", text: `I've written a cold email and a follow-up for ${first} at ${co}. Check the right panel to review, copy, or save them as drafts.` }
            : m
        )
      );
      setEmailCards((prev) => [...newCards, ...prev]);
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  const handleCopy = (card: EmailCard) => {
    navigator.clipboard.writeText(`Subject: ${card.subject}\n\n${card.body}`).catch(() => {});
    setCopiedId(card.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSaveDraft = (card: EmailCard) => {
    setDrafts((prev) => [
      { id: Date.now(), recipient: card.recipient, type: card.type, subject: card.subject, sent: false },
      ...prev,
    ]);
  };

  const toggleExpanded = (cardId: number) => {
    setExpandedCards((prev) => {
      const s = new Set(prev);
      if (s.has(cardId)) s.delete(cardId); else s.add(cardId);
      return s;
    });
  };

  const toggleSent = (draftId: number) => {
    setDrafts((prev) => prev.map((d) => (d.id === draftId ? { ...d, sent: !d.sent } : d)));
  };

  const deleteDraft = (draftId: number) => {
    setDrafts((prev) => prev.filter((d) => d.id !== draftId));
  };

  return (
    <div
      data-testid="page-pitch"
      style={{ flex: 1, display: "flex", flexDirection: "row", overflow: "hidden", fontFamily: '"Cabinet Grotesk", sans-serif' }}
    >
      {/* ── LEFT: Recipient Panel ── */}
      <div style={{ width: 260, flexShrink: 0, borderRight: "1px solid #E8E8E4", background: "#FFFFFF", overflowY: "auto", display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 12, fontWeight: 800, color: "#18171A", padding: "16px 16px 10px", borderBottom: "1px solid #E8E8E4", flexShrink: 0 }}>
          Recipient
        </div>

        {/* Pre-filled card */}
        {selectedRecipient && (
          <div style={{ background: "#EEF3FF", border: "1px solid #DBEAFE", borderRadius: 8, padding: 12, margin: 12, flexShrink: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: selectedRecipient.email ? 6 : 0 }}>
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: selectedRecipient.avatarColor, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800, color: "#FFFFFF", flexShrink: 0 }}>
                {selectedRecipient.initials}
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#18171A" }}>{selectedRecipient.name}</div>
                <div style={{ fontSize: 10, color: "#6B6870" }}>
                  {selectedRecipient.title}{selectedRecipient.company ? ` · ${selectedRecipient.company}` : ""}
                </div>
              </div>
            </div>
            {selectedRecipient.email && (
              <div style={{ fontFamily: '"DM Mono", monospace', fontSize: 10, color: "#1A56DB" }}>
                {selectedRecipient.email}
              </div>
            )}
          </div>
        )}

        {/* Select from leads */}
        <div style={{ padding: "8px 12px 4px", flexShrink: 0 }}>
          <div style={{ fontFamily: '"DM Mono", monospace', fontSize: 10, textTransform: "uppercase", letterSpacing: "0.5px", color: "#A8A6AE" }}>
            Select from leads
          </div>
        </div>
        <div style={{ flex: 1 }}>
          {pitchLeads.map((lead) => {
            const isSelected = selectedRecipient?.name === lead.name;
            const isHovered = hoveredLeadId === lead.id;
            return (
              <div
                key={lead.id}
                data-testid={`pitch-lead-${lead.id}`}
                onClick={() => setSelectedRecipient(lead)}
                onMouseEnter={() => setHoveredLeadId(lead.id)}
                onMouseLeave={() => setHoveredLeadId(null)}
                style={{
                  display: "flex", alignItems: "center", gap: 8, padding: "7px 12px",
                  cursor: "pointer", borderRadius: 5, margin: "1px 6px",
                  background: isSelected ? "#EEF3FF" : isHovered ? "#F4F3EF" : "transparent",
                  transition: "background 0.12s",
                }}
              >
                <div style={{ width: 24, height: 24, borderRadius: "50%", background: lead.avatarColor, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, fontWeight: 800, color: "#FFFFFF", flexShrink: 0 }}>
                  {lead.initials}
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#18171A" }}>{lead.name}</div>
                  <div style={{ fontSize: 10, color: "#A8A6AE" }}>{lead.company}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── MIDDLE: Chat Area ── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Top bar */}
        <div style={{ padding: "10px 20px", borderBottom: "1px solid #E8E8E4", background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: "#18171A" }}>✉️ Pitch Writer</span>
          <div style={{ display: "flex", gap: 4 }}>
            {pitchTypes.map((type) => {
              const isActive = activePitchType === type;
              return (
                <button
                  key={type}
                  data-testid={`pitch-type-${type.replace(/[^a-zA-Z]/g, "").toLowerCase()}`}
                  onClick={() => setActivePitchType(type)}
                  style={{
                    padding: "4px 10px", borderRadius: 14, fontSize: 10.5, fontWeight: 600,
                    cursor: "pointer", border: `1px solid ${isActive ? "#0F172A" : "#E8E8E4"}`,
                    background: isActive ? "#0F172A" : "#FFFFFF",
                    color: isActive ? "#FFFFFF" : "#6B6870",
                    fontFamily: '"Cabinet Grotesk", sans-serif',
                    transition: "all 0.12s",
                  }}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: "auto", padding: "20px 24px", display: "flex", flexDirection: "column", gap: 16 }}>
          {messages.length === 0 ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", paddingTop: 48 }}>
              <div style={{ fontSize: 40, marginBottom: 14 }}>✉️</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#18171A", marginBottom: 14 }}>
                Select a recipient and a pitch type, then tell me:
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, justifyContent: "center" }}>
                {starterPrompts.map((prompt, i) => (
                  <button
                    key={i}
                    data-testid={`starter-prompt-${i}`}
                    onClick={() => { setInputValue(prompt); textareaRef.current?.focus(); }}
                    onMouseEnter={() => setHoveredPrompt(i)}
                    onMouseLeave={() => setHoveredPrompt(null)}
                    style={{
                      background: hoveredPrompt === i ? "#F4F3EF" : "#FFFFFF",
                      border: "1px solid #E8E8E4", padding: "5px 12px", borderRadius: 14,
                      fontSize: 11, color: "#6B6870", cursor: "pointer",
                      fontFamily: '"Cabinet Grotesk", sans-serif', transition: "background 0.12s",
                    }}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) =>
              msg.role === "user" ? (
                <div key={msg.id} data-testid="pitch-bubble-user" style={{ display: "flex", flexDirection: "row-reverse", gap: 10, alignItems: "flex-start" }}>
                  <div style={{ width: 26, height: 26, borderRadius: "50%", background: "linear-gradient(135deg, #1A56DB, #60A5FA)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800, color: "#FFFFFF", flexShrink: 0 }}>
                    AJ
                  </div>
                  <div style={{ maxWidth: "70%", padding: "11px 14px", background: "#0F172A", color: "#FFFFFF", fontSize: 13, lineHeight: 1.6, borderRadius: "8px 3px 8px 8px", fontFamily: '"Cabinet Grotesk", sans-serif' }}>
                    {msg.text}
                  </div>
                </div>
              ) : (
                <div key={msg.id} data-testid={msg.role === "thinking" ? "pitch-bubble-thinking" : "pitch-bubble-ai"} style={{ display: "flex", flexDirection: "row", gap: 10, alignItems: "flex-start" }}>
                  <div style={{ width: 26, height: 26, borderRadius: "50%", background: "#0F172A", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 }}>
                    🕷
                  </div>
                  <div style={{ maxWidth: "78%", padding: "11px 14px", background: "#FFFFFF", border: "1px solid #E8E8E4", color: "#18171A", fontSize: 13, lineHeight: 1.6, borderRadius: "3px 8px 8px 8px", fontFamily: '"Cabinet Grotesk", sans-serif' }}>
                    {msg.role === "thinking" ? (
                      <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                        {[0, 1, 2].map((i) => (
                          <span key={i} style={{ width: 5, height: 5, borderRadius: "50%", background: "#A8A6AE", display: "inline-block", animation: `blink 1.2s ease-in-out ${i * 0.2}s infinite` }} />
                        ))}
                      </div>
                    ) : (
                      msg.text
                    )}
                  </div>
                </div>
              )
            )
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input area */}
        <div style={{ padding: "14px 20px", borderTop: "1px solid #E8E8E4", background: "#FFFFFF", flexShrink: 0 }}>
          <div style={{ display: "flex", gap: 8, marginBottom: 6 }}>
            <textarea
              ref={textareaRef}
              data-testid="pitch-textarea"
              value={inputValue}
              onChange={(e) => { setInputValue(e.target.value); autoResize(); }}
              onKeyDown={handleKeyDown}
              placeholder="Describe what you want to achieve with this email..."
              rows={1}
              style={{
                flex: 1, resize: "none", border: "1px solid #E8E8E4", borderRadius: 8,
                padding: "11px 14px", fontSize: 13, lineHeight: 1.5,
                fontFamily: '"Cabinet Grotesk", sans-serif', color: "#18171A",
                background: "#FFFFFF", outline: "none", height: 44, minHeight: 44,
                transition: "border-color 0.14s",
              }}
            />
            <button
              data-testid="btn-pitch-send"
              onClick={handleSend}
              style={{
                width: 42, height: 42, borderRadius: 8, background: "#0F172A", border: "none",
                cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 16, color: "#FFFFFF", flexShrink: 0, alignSelf: "flex-end",
              }}
            >
              ➤
            </button>
          </div>
          <div style={{ fontSize: 10, color: "#A8A6AE", fontFamily: '"Cabinet Grotesk", sans-serif' }}>
            Spydar will write a personalized cold email + a follow-up for no reply
          </div>
        </div>
      </div>

      {/* ── RIGHT: Email Output ── */}
      <div style={{ width: 320, flexShrink: 0, borderLeft: "1px solid #E8E8E4", background: "#FFFFFF", overflowY: "auto", display: "flex", flexDirection: "column" }}>
        {/* Header */}
        <div style={{ padding: "16px 16px 10px", borderBottom: "1px solid #E8E8E4", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
          <span style={{ fontSize: 12, fontWeight: 800, color: "#18171A" }}>Generated Emails</span>
          {emailCards.length > 0 && (
            <span style={{ fontFamily: '"DM Mono", monospace', fontSize: 10, background: "#F4F3EF", padding: "2px 7px", borderRadius: 8, color: "#6B6870" }}>
              {emailCards.length}
            </span>
          )}
        </div>

        {emailCards.length === 0 ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "40px 20px" }}>
            <div style={{ fontSize: 32, color: "#D4D3CE", marginBottom: 8 }}>✉️</div>
            <div style={{ fontSize: 12, color: "#A8A6AE", fontFamily: '"Cabinet Grotesk", sans-serif' }}>
              Your emails will appear here
            </div>
          </div>
        ) : (
          <div style={{ padding: 12, display: "flex", flexDirection: "column", gap: 12 }}>
            {emailCards.map((card) => {
              const isCold = card.type === "cold";
              const isExpanded = expandedCards.has(card.id);
              const isCopied = copiedId === card.id;
              const bodyLines = card.body.split("\n");
              const shouldTruncate = bodyLines.length > 8;
              const displayBody = shouldTruncate && !isExpanded
                ? bodyLines.slice(0, 8).join("\n") + "…"
                : card.body;

              return (
                <div key={card.id} data-testid={`email-card-${card.id}`} style={{ background: "#FFFFFF", border: "1px solid #E8E8E4", borderRadius: 8, overflow: "hidden" }}>
                  {/* Card header */}
                  <div style={{ padding: "10px 14px", borderBottom: "1px solid #E8E8E4", background: "#FAFAF8", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontFamily: '"DM Mono", monospace', fontSize: 9, fontWeight: 700, textTransform: "uppercase", padding: "2px 6px", borderRadius: 4, background: isCold ? "#EEF3FF" : "#FFFBEB", color: isCold ? "#1A56DB" : "#D97706" }}>
                        {isCold ? "Cold Email" : "Follow-Up"}
                      </span>
                      <span style={{ fontSize: 11, color: "#6B6870" }}>To: {card.recipient}</span>
                    </div>
                    <div style={{ display: "flex", gap: 2 }}>
                      <button onClick={() => handleCopy(card)} style={{ background: "transparent", border: "none", cursor: "pointer", fontSize: 13, padding: "2px 4px" }} title="Copy">📋</button>
                      <button onClick={() => handleSaveDraft(card)} style={{ background: "transparent", border: "none", cursor: "pointer", fontSize: 13, padding: "2px 4px" }} title="Save draft">💾</button>
                    </div>
                  </div>

                  {/* Card body */}
                  <div style={{ padding: "12px 14px" }}>
                    <div style={{ marginBottom: 8 }}>
                      <span style={{ fontFamily: '"DM Mono", monospace', fontSize: 9, color: "#A8A6AE" }}>Subject: </span>
                      <span style={{ fontSize: 12, fontWeight: 600, color: "#18171A" }}>{card.subject}</span>
                    </div>
                    <div style={{ fontSize: 12, color: "#18171A", lineHeight: 1.6, whiteSpace: "pre-wrap" }}>
                      {displayBody}
                    </div>
                    {shouldTruncate && (
                      <button
                        onClick={() => toggleExpanded(card.id)}
                        style={{ background: "transparent", border: "none", color: "#1A56DB", fontSize: 11, cursor: "pointer", marginTop: 4, padding: 0, fontFamily: '"Cabinet Grotesk", sans-serif' }}
                      >
                        {isExpanded ? "Show less" : "Show more"}
                      </button>
                    )}
                  </div>

                  {/* Card footer */}
                  <div style={{ padding: "8px 14px", borderTop: "1px solid #E8E8E4", display: "flex", gap: 6 }}>
                    <button
                      data-testid={`btn-copy-${card.id}`}
                      onClick={() => handleCopy(card)}
                      style={{ background: "#0F172A", color: "#FFFFFF", fontSize: 10, fontWeight: 600, padding: "4px 10px", borderRadius: 5, border: "none", cursor: "pointer", fontFamily: '"Cabinet Grotesk", sans-serif' }}
                    >
                      {isCopied ? "✓ Copied!" : "📋 Copy"}
                    </button>
                    <button
                      data-testid={`btn-save-${card.id}`}
                      onClick={() => handleSaveDraft(card)}
                      style={{ background: "transparent", border: "1px solid #E8E8E4", color: "#6B6870", fontSize: 10, fontWeight: 600, padding: "4px 10px", borderRadius: 5, cursor: "pointer", fontFamily: '"Cabinet Grotesk", sans-serif' }}
                    >
                      ↓ Save Draft
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Saved Drafts */}
        {drafts.length > 0 && (
          <div style={{ padding: "0 12px 16px" }}>
            <div style={{ fontFamily: '"DM Mono", monospace', fontSize: 10, textTransform: "uppercase", letterSpacing: "0.5px", color: "#A8A6AE", marginTop: 16, marginBottom: 8 }}>
              Saved Drafts
            </div>
            {drafts.map((draft) => (
              <div key={draft.id} style={{ padding: "10px 12px", background: "#F4F3EF", borderRadius: 6, marginBottom: 6 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: "#18171A" }}>{draft.recipient}</span>
                    <span style={{ fontFamily: '"DM Mono", monospace', fontSize: 8, fontWeight: 700, textTransform: "uppercase", padding: "1px 5px", borderRadius: 3, background: draft.type === "cold" ? "#EEF3FF" : "#FFFBEB", color: draft.type === "cold" ? "#1A56DB" : "#D97706" }}>
                      {draft.type === "cold" ? "Cold" : "Follow-Up"}
                    </span>
                  </div>
                  <div style={{ display: "flex", gap: 4 }}>
                    <button
                      data-testid={`btn-sent-${draft.id}`}
                      onClick={() => toggleSent(draft.id)}
                      style={{ background: draft.sent ? "#ECFDF5" : "transparent", border: `1px solid ${draft.sent ? "#059669" : "#E8E8E4"}`, color: draft.sent ? "#059669" : "#A8A6AE", fontSize: 9, fontWeight: 700, padding: "2px 7px", borderRadius: 4, cursor: "pointer", fontFamily: '"Cabinet Grotesk", sans-serif', transition: "all 0.14s" }}
                    >
                      {draft.sent ? "✓ Sent" : "Sent?"}
                    </button>
                    <button
                      data-testid={`btn-delete-draft-${draft.id}`}
                      onClick={() => deleteDraft(draft.id)}
                      style={{ background: "transparent", border: "none", cursor: "pointer", color: "#A8A6AE", fontSize: 13, padding: "0 2px" }}
                    >
                      🗑
                    </button>
                  </div>
                </div>
                <div style={{ fontSize: 10, color: "#6B6870", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontFamily: '"Cabinet Grotesk", sans-serif' }}>
                  {draft.subject}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
