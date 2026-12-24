// src/pages/StudyGuide.jsx
// Static reference: exam facts, topic weights, study roadmap, resources.
// Claude Code prompt suggestions:
//   "Add a progress tracker so users can check off completed roadmap tasks"
//   "Add a search/filter to the resources list"
//   "Add a printable PDF export of the study guide"

import { useState } from "react";
import { EXAM_FACTS, TOPICS, RESOURCES, ROADMAP } from "../data/examData";

const TAG_COLORS = {
  Official: "#1a6b4a",
  "Study Prep": "#2d5a8e",
  Practice: "#8b1a1a",
  Reference: "#5c3a7a",
  Research: "#7a5a1a",
};

export function StudyGuide() {
  const [expandedTopic, setExpandedTopic] = useState(null);

  return (
    <div>
      {/* Exam Facts */}
      <SectionHeader number="01" title="Exam At a Glance" />
      <div style={styles.factsGrid}>
        {EXAM_FACTS.map((f, i) => (
          <div key={i} style={{ ...styles.factCard, background: i % 2 === 0 ? "#141414" : "#111" }}>
            <div style={styles.factLabel}>{f.label.toUpperCase()}</div>
            <div style={styles.factValue}>{f.value}</div>
          </div>
        ))}
      </div>

      {/* Function Weights */}
      <SectionHeader number="02" title="Function Weighting" />
      <p style={styles.bodyText}>
        The Series 7 is organized around four major job functions. F3 alone accounts for nearly
        three-quarters of your score — product knowledge, suitability, and options are where you
        win or lose the exam.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 40 }}>
        {TOPICS.map((t) => (
          <div key={t.id} style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={styles.topicId}>{t.id}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                <span style={{ fontSize: 13, color: "#ccc" }}>{t.label.replace(`${t.id} — `, "")}</span>
                <span style={{ fontSize: 12, color: t.color, fontWeight: 700, fontFamily: "monospace" }}>
                  {t.weight} ({t.questions}q)
                </span>
              </div>
              <div style={styles.barTrack}>
                <div style={{ ...styles.barFill, width: `${t.weightNum}%`, background: t.color }} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Topic Deep Dive */}
      <SectionHeader number="03" title="Content by Function" />
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 40 }}>
        {TOPICS.map((t) => (
          <div
            key={t.id}
            style={{
              border: `1px solid ${expandedTopic === t.id ? t.color : "#222"}`,
              borderRadius: 2,
              overflow: "hidden",
              transition: "border-color 0.2s",
            }}
          >
            <button
              onClick={() => setExpandedTopic(expandedTopic === t.id ? null : t.id)}
              style={styles.topicToggle}
            >
              <div>
                <span style={{ fontFamily: "monospace", fontSize: 11, color: t.color, letterSpacing: 2, display: "block", marginBottom: 3 }}>
                  {t.id} · {t.weight} OF EXAM
                </span>
                <span style={{ color: "#e8e0d0", fontSize: 16, fontWeight: 600 }}>
                  {t.label.replace(`${t.id} — `, "")}
                </span>
              </div>
              <span style={{ color: t.color, fontSize: 20, transform: expandedTopic === t.id ? "rotate(90deg)" : "none", transition: "transform 0.2s" }}>
                ›
              </span>
            </button>
            {expandedTopic === t.id && (
              <div style={{ padding: "0 20px 20px", background: "#0e0e0e" }}>
                <div style={{ borderTop: `1px solid ${t.color}33`, paddingTop: 18, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                  <div>
                    <div style={styles.miniLabel}>SUBTOPICS</div>
                    {t.subtopics.map((s, i) => (
                      <div key={i} style={{ display: "flex", gap: 8, marginBottom: 7 }}>
                        <span style={{ color: t.color, fontSize: 12, marginTop: 2 }}>▸</span>
                        <span style={{ color: "#ccc", fontSize: 13, lineHeight: 1.5 }}>{s}</span>
                      </div>
                    ))}
                  </div>
                  <div>
                    <div style={styles.miniLabel}>KEY RULES</div>
                    {t.keyRules.map((r, i) => (
                      <div key={i} style={styles.ruleChip}>{r}</div>
                    ))}
                    <div style={{ marginTop: 14, padding: "12px 14px", background: `${t.color}15`, border: `1px solid ${t.color}40`, borderRadius: 2 }}>
                      <div style={{ ...styles.miniLabel, color: t.color, marginBottom: 6 }}>EXAM TIP</div>
                      <p style={{ color: "#c8c0b0", fontSize: 13, lineHeight: 1.6, margin: 0 }}>{t.examTip}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Study Roadmap */}
      <SectionHeader number="04" title="10-Week Study Roadmap" />
      <div style={{ position: "relative", marginBottom: 40 }}>
        <div style={{ position: "absolute", left: 110, top: 0, bottom: 0, width: 1, background: "#222" }} />
        {ROADMAP.map((phase, i) => (
          <div key={i} style={{ display: "flex", gap: 0, marginBottom: 24 }}>
            <div style={{ width: 150, flexShrink: 0, paddingRight: 28, textAlign: "right" }}>
              <div style={{ fontFamily: "monospace", fontSize: 11, color: "#1a6b4a", letterSpacing: 1, marginBottom: 3 }}>
                {phase.phase.toUpperCase()}
              </div>
              <div style={{ fontSize: 13, color: "#666", fontStyle: "italic" }}>{phase.title}</div>
            </div>
            <div style={{ position: "relative", paddingLeft: 28 }}>
              <div style={styles.timelineDot} />
              <div style={styles.phaseCard}>
                {phase.tasks.map((task, j) => (
                  <div key={j} style={{ display: "flex", gap: 10, marginBottom: j < phase.tasks.length - 1 ? 8 : 0 }}>
                    <span style={{ color: "#444", fontSize: 12, marginTop: 1, flexShrink: 0 }}>□</span>
                    <span style={{ color: "#bbb", fontSize: 14, lineHeight: 1.5 }}>{task}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Resources */}
      <SectionHeader number="05" title="Trusted Resources" />
      {["Official", "Study Prep", "Practice", "Reference", "Research"].map((tag) => {
        const filtered = RESOURCES.filter((r) => r.tag === tag);
        return (
          <div key={tag} style={{ marginBottom: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
              <div style={{ background: TAG_COLORS[tag], color: "#fff", fontFamily: "monospace", fontSize: 10, letterSpacing: 2, padding: "3px 10px", borderRadius: 1 }}>
                {tag.toUpperCase()}
              </div>
              <div style={{ flex: 1, height: 1, background: "#1e1e1e" }} />
            </div>
            {filtered.map((r, i) => (
              <a
                key={i}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                style={styles.resourceLink}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = TAG_COLORS[tag])}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#1e1e1e")}
              >
                <span style={{ color: "#d0c8b8", fontSize: 14 }}>{r.name}</span>
                <span style={{ color: "#444", fontSize: 12 }}>↗</span>
              </a>
            ))}
          </div>
        );
      })}
    </div>
  );
}

function SectionHeader({ number, title }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginBottom: 20 }}>
      <span style={{ fontFamily: "monospace", fontSize: 12, color: "#333", letterSpacing: 1 }}>{number}</span>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: "#f0e8d8", margin: 0 }}>{title}</h2>
      <div style={{ flex: 1, height: 1, background: "#1e1e1e" }} />
    </div>
  );
}

const styles = {
  factsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: 2,
    border: "1px solid #222",
    marginBottom: 36,
  },
  factCard: { padding: "14px 18px" },
  factLabel: { fontSize: 11, color: "#666", fontFamily: "monospace", letterSpacing: 1, marginBottom: 4 },
  factValue: { fontSize: 15, color: "#e8e0d0", fontWeight: 600 },
  bodyText: { color: "#999", fontSize: 14, lineHeight: 1.7, marginBottom: 20 },
  topicId: { width: 36, fontFamily: "monospace", fontSize: 12, color: "#666", flexShrink: 0 },
  barTrack: { height: 6, background: "#1a1a1a", borderRadius: 1 },
  barFill: { height: "100%", borderRadius: 1 },
  topicToggle: {
    width: "100%", textAlign: "left", background: "#111", border: "none",
    padding: "16px 20px", cursor: "pointer", display: "flex",
    justifyContent: "space-between", alignItems: "center",
  },
  miniLabel: { fontSize: 11, color: "#666", fontFamily: "monospace", letterSpacing: 1, marginBottom: 10 },
  ruleChip: {
    background: "#141414", border: "1px solid #1e1e1e", borderRadius: 2,
    padding: "7px 12px", marginBottom: 6, fontSize: 13, color: "#bbb", fontFamily: "monospace",
  },
  timelineDot: {
    position: "absolute", left: -6, top: 4, width: 12, height: 12,
    borderRadius: "50%", background: "#1a6b4a", border: "2px solid #0f0f0f",
  },
  phaseCard: { background: "#111", border: "1px solid #1e1e1e", borderRadius: 2, padding: "14px 18px" },
  resourceLink: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    background: "#111", border: "1px solid #1e1e1e", borderRadius: 2,
    padding: "12px 18px", marginBottom: 4, textDecoration: "none", transition: "border-color 0.15s",
  },
};
