// src/App.jsx
// Root component. Handles tab navigation and owns the coach state, which the
// Practice and Coach pages share.

import { useState } from "react";
import { StudyGuide } from "./pages/StudyGuide";
import { Coach } from "./pages/Coach";
import { Practice } from "./pages/Practice";
import { useCoach } from "./hooks/useCoach";

const NAV = [
  { id: "guide", label: "Study Guide" },
  { id: "practice", label: "Practice" },
  { id: "coach", label: "AI Coach" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("guide");
  const coach = useCoach();

  const explainWithCoach = (prompt) => {
    setActiveTab("coach");
    if (coach.backendStatus !== "unavailable") {
      coach.sendMessage(prompt, { remember: false });
    }
  };

  return (
    <div style={styles.root}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div style={styles.brandRow}>
            <div style={styles.finraBadge}>FINRA</div>
            <div>
              <h1 style={styles.title}>Series 7 Coach</h1>
              <p style={styles.subtitle}>General Securities Representative Exam · Professional Prep</p>
            </div>
          </div>
          <nav style={styles.nav}>
            {NAV.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                style={{
                  ...styles.navBtn,
                  background: activeTab === item.id ? "#1a6b4a" : "transparent",
                  color: activeTab === item.id ? "#fff" : "#888",
                  border: `1px solid ${activeTab === item.id ? "#1a6b4a" : "#333"}`,
                  fontWeight: activeTab === item.id ? 700 : 400,
                }}
              >
                {item.label.toUpperCase()}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Page content */}
      <main style={styles.main}>
        <div style={styles.mainInner}>
          {activeTab === "guide" && <StudyGuide />}
          {/* Stays mounted so answers and generated questions survive tab switches */}
          <div hidden={activeTab !== "practice"}>
            <Practice coach={coach} onExplain={explainWithCoach} />
          </div>
          {activeTab === "coach" && <Coach coach={coach} />}
        </div>
      </main>

      {/* Footer */}
      <footer style={styles.footer}>
        NOT AFFILIATED WITH OR ENDORSED BY FINRA · FOR EDUCATIONAL PURPOSES ONLY
      </footer>
    </div>
  );
}

const styles = {
  root: {
    fontFamily: "Georgia, 'Times New Roman', serif",
    background: "#0f0f0f",
    minHeight: "100vh",
    color: "#e8e0d0",
    display: "flex",
    flexDirection: "column",
  },
  header: {
    background: "linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 50%, #0f1a12 100%)",
    borderBottom: "1px solid #2a2a2a",
    padding: "28px 40px 20px",
    flexShrink: 0,
  },
  headerInner: { maxWidth: 960, margin: "0 auto" },
  brandRow: { display: "flex", alignItems: "flex-start", gap: 16, marginBottom: 16 },
  finraBadge: {
    background: "#1a6b4a", color: "#fff", fontFamily: "monospace",
    fontSize: 11, fontWeight: 700, letterSpacing: 2,
    padding: "4px 10px", borderRadius: 2, marginTop: 4, whiteSpace: "nowrap",
  },
  title: { fontSize: 28, fontWeight: 700, margin: 0, color: "#f0e8d8", lineHeight: 1.1 },
  subtitle: { margin: "5px 0 0", fontSize: 13, color: "#666", fontStyle: "italic", letterSpacing: 0.3 },
  nav: { display: "flex", gap: 6 },
  navBtn: {
    padding: "6px 18px", borderRadius: 2, cursor: "pointer",
    fontFamily: "monospace", fontSize: 12, letterSpacing: 1, transition: "all 0.15s",
  },
  main: { flex: 1, overflowY: "auto", padding: "32px 40px" },
  mainInner: { maxWidth: 960, margin: "0 auto" },
  footer: {
    borderTop: "1px solid #1a1a1a", padding: "16px 40px",
    textAlign: "center", color: "#333", fontSize: 11, fontFamily: "monospace",
    letterSpacing: 0.5, flexShrink: 0,
  },
};
