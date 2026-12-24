// src/pages/Coach.jsx
// Chat UI for the AI coach. Falls back to setup steps and a sample exchange
// when no model backend is available.

import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { BackendSetup } from "../components/BackendSetup";
import { SAMPLE_EXCHANGE } from "../data/examData";

const QUICK_PROMPTS = [
  "Explain the difference between a buy limit and a buy stop order",
  "Walk me through a covered call example with numbers",
  "What is Regulation BI and how does it differ from suitability under Rule 2111?",
  "How do I calculate a margin call? Give me an example",
  "Generate a Series 7 practice question on municipal bonds",
  "Explain the settlement rules for different security types",
];

export function Coach({ coach }) {
  const {
    messages,
    isLoading,
    error,
    sendMessage,
    clearConversation,
    provider,
    setProvider,
    backendStatus,
    recheckBackend,
    history,
    clearHistory,
  } = coach;
  const unavailable = backendStatus === "unavailable";
  const canSend = !isLoading && !unavailable;
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);

  // Auto-scroll to latest message
  useEffect(() => {
    if (messages.length > 0) bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = () => {
    if (!input.trim() || !canSend) return;
    sendMessage(input.trim());
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 140px)" }}>

      {/* Header bar */}
      <div style={styles.coachHeader}>
        <div>
          <div style={styles.coachTitle}>AI Coach</div>
          <div style={styles.coachSubtitle}>
            Powered by Claude · Series 7 Expert Mode ·{" "}
            {provider === "local" ? "Claude Code (local)" : "Anthropic API"}
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <ProviderToggle provider={provider} setProvider={setProvider} disabled={isLoading} />
          {messages.length > 0 && (
            <button onClick={clearConversation} disabled={isLoading} style={styles.clearBtn}>
              Clear conversation
            </button>
          )}
        </div>
      </div>

      {/* Recent questions */}
      <RecentHistory
        history={history}
        onPick={sendMessage}
        onClear={clearHistory}
        disabled={!canSend}
      />

      {/* Message area */}
      <div style={styles.messageArea}>
        {messages.length === 0 && !unavailable && (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>◈</div>
            <h3 style={styles.emptyTitle}>Ask anything about the Series 7</h3>
            <p style={styles.emptyBody}>
              Options strategies, bond math, suitability rules, order types, margin
              calculations — or ask me to generate a practice question on any topic.
            </p>
            <div style={styles.quickPromptsGrid}>
              {QUICK_PROMPTS.map((prompt, i) => (
                <button
                  key={i}
                  style={styles.quickPrompt}
                  onClick={() => sendMessage(prompt)}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#1a6b4a")}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#222")}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <MessageBubble key={i} message={msg} />
        ))}

        {isLoading && <TypingIndicator />}

        {unavailable && (
          <BackendSetup provider={provider} setProvider={setProvider} onRecheck={recheckBackend} />
        )}
        {unavailable && messages.length === 0 && (
          <>
            <div style={styles.sampleLabel}>SAMPLE EXCHANGE · PRE-WRITTEN, NOT A LIVE REPLY</div>
            {SAMPLE_EXCHANGE.map((msg, i) => (
              <MessageBubble key={i} message={msg} />
            ))}
          </>
        )}

        {error && (
          <div style={styles.errorBanner}>
            <span style={{ color: "#ff6b6b" }}>⚠ {error}</span>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <div style={styles.inputArea}>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={
            unavailable
              ? "Connect a backend to start asking questions"
              : "Ask a Series 7 question, or request a practice problem..."
          }
          rows={3}
          style={styles.textarea}
          disabled={!canSend}
        />
        <button
          onClick={handleSend}
          disabled={!canSend || !input.trim()}
          style={{
            ...styles.sendBtn,
            opacity: !canSend || !input.trim() ? 0.4 : 1,
            cursor: !canSend || !input.trim() ? "not-allowed" : "pointer",
          }}
        >
          {isLoading ? "..." : "Send"}
        </button>
      </div>
    </div>
  );
}

function RecentHistory({ history, onPick, onClear, disabled }) {
  const [open, setOpen] = useState(false);
  if (!history || history.length === 0) return null;

  return (
    <div style={styles.historyWrap}>
      <button
        onClick={() => setOpen((v) => !v)}
        style={styles.historySummary}
        aria-expanded={open}
      >
        <span>
          {open ? "▾" : "▸"} Recent questions · {history.length}
        </span>
        {open && (
          <span
            role="button"
            tabIndex={0}
            onClick={(e) => {
              e.stopPropagation();
              onClear();
            }}
            style={styles.historyClear}
          >
            clear
          </span>
        )}
      </button>
      {open && (
        <ol style={styles.historyList}>
          {history.map((item, i) => (
            <li key={item.ts + "-" + i} style={styles.historyItem}>
              <button
                disabled={disabled}
                onClick={() => onPick(item.text)}
                title="Re-ask this question"
                style={{
                  ...styles.historyBtn,
                  cursor: disabled ? "not-allowed" : "pointer",
                  opacity: disabled ? 0.5 : 1,
                }}
              >
                <span style={styles.historyIndex}>{String(i + 1).padStart(2, "0")}</span>
                <span style={styles.historyText}>{item.text}</span>
              </button>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

function ProviderToggle({ provider, setProvider, disabled }) {
  const options = [
    { value: "api", label: "API" },
    { value: "local", label: "Claude Code" },
  ];
  return (
    <div style={styles.toggleGroup} title="Choose where coach responses come from">
      {options.map((opt) => {
        const active = provider === opt.value;
        return (
          <button
            key={opt.value}
            disabled={disabled}
            onClick={() => setProvider(opt.value)}
            style={{
              ...styles.toggleBtn,
              background: active ? "#0f2a1a" : "transparent",
              color: active ? "#d0e8d8" : "#888",
              borderColor: active ? "#1a6b4a" : "#2a2a2a",
              cursor: disabled ? "not-allowed" : "pointer",
            }}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

function MessageBubble({ message }) {
  const isUser = message.role === "user";
  return (
    <div style={{ ...styles.bubble, alignSelf: isUser ? "flex-end" : "flex-start", maxWidth: isUser ? "70%" : "85%" }}>
      <div style={{ fontSize: 10, color: "#555", fontFamily: "monospace", letterSpacing: 1, marginBottom: 6 }}>
        {isUser ? "YOU" : "COACH"}
      </div>
      <div className="bubbleContent" style={{
        ...styles.bubbleContent,
        background: isUser ? "#0f2a1a" : "#141414",
        border: `1px solid ${isUser ? "#1a4a2a" : "#222"}`,
      }}>
        {isUser ? (
          <p style={{ margin: 0, color: "#d0e8d8", fontSize: 14, lineHeight: 1.6, whiteSpace: "pre-wrap" }}>{message.content}</p>
        ) : (
          <div style={styles.markdownWrapper}>
            <ReactMarkdown>{message.content}</ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div style={{ alignSelf: "flex-start" }}>
      <div style={{ fontSize: 10, color: "#555", fontFamily: "monospace", letterSpacing: 1, marginBottom: 6 }}>COACH</div>
      <div style={{ ...styles.bubbleContent, background: "#141414", border: "1px solid #222" }}>
        <div style={styles.typingDots}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ ...styles.dot, animationDelay: `${i * 0.2}s` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  coachHeader: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "0 0 16px", borderBottom: "1px solid #1e1e1e", marginBottom: 20,
    flexShrink: 0,
  },
  coachTitle: { fontSize: 18, fontWeight: 700, color: "#f0e8d8" },
  coachSubtitle: { fontSize: 12, color: "#555", fontFamily: "monospace", letterSpacing: 1, marginTop: 3 },
  historyWrap: {
    marginBottom: 16, border: "1px solid #1e1e1e", borderRadius: 2, background: "#0c0c0c",
    flexShrink: 0,
  },
  historySummary: {
    width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center",
    background: "transparent", border: "none", color: "#888",
    padding: "8px 12px", fontSize: 11, fontFamily: "monospace", letterSpacing: 1,
    cursor: "pointer", textAlign: "left",
  },
  historyClear: {
    color: "#666", fontSize: 10, fontFamily: "monospace", letterSpacing: 1,
    padding: "2px 6px", border: "1px solid #222", borderRadius: 2, cursor: "pointer",
  },
  historyList: {
    listStyle: "none", margin: 0, padding: "4px 0 8px", borderTop: "1px solid #1e1e1e",
    maxHeight: 220, overflowY: "auto",
  },
  historyItem: { margin: 0 },
  historyBtn: {
    width: "100%", display: "flex", gap: 10, alignItems: "flex-start",
    background: "transparent", border: "none", color: "#aaa",
    padding: "6px 12px", fontSize: 13, fontFamily: "Georgia, serif",
    textAlign: "left", lineHeight: 1.4,
  },
  historyIndex: {
    color: "#555", fontSize: 10, fontFamily: "monospace", letterSpacing: 1,
    flexShrink: 0, paddingTop: 3,
  },
  historyText: {
    flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
  },
  toggleGroup: {
    display: "inline-flex", border: "1px solid #2a2a2a", borderRadius: 2, overflow: "hidden",
  },
  toggleBtn: {
    border: "none", borderRight: "1px solid #2a2a2a",
    padding: "6px 12px", fontSize: 11, fontFamily: "monospace", letterSpacing: 1,
  },
  clearBtn: {
    background: "transparent", border: "1px solid #333", color: "#666",
    padding: "6px 14px", borderRadius: 2, cursor: "pointer", fontSize: 12, fontFamily: "monospace",
  },
  messageArea: {
    flex: 1, overflowY: "auto", display: "flex", flexDirection: "column",
    gap: 20, paddingBottom: 20,
  },
  emptyState: { textAlign: "center", padding: "40px 20px" },
  emptyIcon: { fontSize: 32, color: "#1a6b4a", marginBottom: 16 },
  emptyTitle: { fontSize: 20, color: "#f0e8d8", margin: "0 0 10px", fontWeight: 600 },
  emptyBody: { color: "#888", fontSize: 14, lineHeight: 1.7, maxWidth: 480, margin: "0 auto 28px" },
  quickPromptsGrid: {
    display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, maxWidth: 640, margin: "0 auto",
  },
  quickPrompt: {
    background: "#111", border: "1px solid #222", color: "#aaa",
    padding: "10px 14px", borderRadius: 2, cursor: "pointer", fontSize: 13,
    lineHeight: 1.4, textAlign: "left", transition: "border-color 0.15s",
    fontFamily: "Georgia, serif",
  },
  sampleLabel: {
    fontSize: 11, color: "#888", fontFamily: "monospace", letterSpacing: 1,
    borderTop: "1px solid #1e1e1e", paddingTop: 16,
  },
  bubble: { display: "flex", flexDirection: "column" },
  bubbleContent: { padding: "12px 16px", borderRadius: 2 },
  markdownWrapper: {
    color: "#d0c8b8", fontSize: 14, lineHeight: 1.7,
    // Markdown element styles injected via global CSS in index.css
  },
  inputArea: {
    display: "flex", gap: 10, paddingTop: 16, borderTop: "1px solid #1e1e1e", flexShrink: 0,
  },
  textarea: {
    flex: 1, background: "#111", border: "1px solid #222", color: "#e8e0d0",
    padding: "12px 14px", borderRadius: 2, fontSize: 14, fontFamily: "Georgia, serif",
    resize: "none", outline: "none", lineHeight: 1.5,
  },
  sendBtn: {
    background: "#1a6b4a", color: "#fff", border: "none", padding: "0 24px",
    borderRadius: 2, fontSize: 13, fontFamily: "monospace", letterSpacing: 1, fontWeight: 700,
    flexShrink: 0,
  },
  errorBanner: {
    background: "#1a0f0f", border: "1px solid #4a1a1a", borderRadius: 2,
    padding: "12px 16px", fontSize: 13,
  },
  typingDots: { display: "flex", gap: 6, padding: "4px 2px" },
  dot: {
    width: 7, height: 7, borderRadius: "50%", background: "#444",
    animation: "pulse 1s infinite ease-in-out",
  },
};
