// src/pages/Practice.jsx
// Practice tab — multiple-choice questions per Series 7 function.
// Starts with the seeded bank in examData.js; user can regenerate a fresh
// set from the coach backend (API or local Claude Code) per function.

import { useState } from "react";
import {
  TOPICS,
  PRACTICE_QUESTIONS,
  PRACTICE_GENERATOR_SYSTEM_PROMPT,
} from "../data/examData";
import { sendToCoach } from "../lib/coachClient";
import { useProgress } from "../hooks/useProgress";
import { BackendSetup } from "../components/BackendSetup";

const QUESTIONS_PER_REGEN = 4;
const RECENT_COUNT = 10;
const LETTERS = ["A", "B", "C", "D"];

export function Practice({ coach, onExplain }) {
  const { provider, setProvider, backendStatus, recheckBackend } = coach;
  const { attempts, recordAttempt, clearProgress } = useProgress();
  const [activeFn, setActiveFn] = useState(TOPICS[0].id);
  const [bank, setBank] = useState(PRACTICE_QUESTIONS);
  const [answers, setAnswers] = useState({}); // { [questionId]: "A"|"B"|"C"|"D" }
  const [revealed, setRevealed] = useState({}); // { [questionId]: true }
  const [regenLoading, setRegenLoading] = useState(false);
  const [regenError, setRegenError] = useState(null);
  const [showSetup, setShowSetup] = useState(false);

  const topic = TOPICS.find((t) => t.id === activeFn);
  const questions = bank[activeFn];

  const pickAnswer = (qid, choice) =>
    setAnswers((prev) => ({ ...prev, [qid]: choice }));
  const submitAnswer = (question) => {
    setRevealed((prev) => ({ ...prev, [question.id]: true }));
    recordAttempt(activeFn, answers[question.id] === question.correct);
  };
  const resetAnswers = (toReset = questions) => {
    const without = (prev) => {
      const next = { ...prev };
      toReset.forEach((q) => delete next[q.id]);
      return next;
    };
    setAnswers(without);
    setRevealed(without);
  };

  const regenerate = async () => {
    if (backendStatus === "unavailable") {
      setShowSetup(true);
      return;
    }
    setRegenLoading(true);
    setRegenError(null);
    try {
      const existingStems = questions.map((q) => q.stem);
      const raw = await sendToCoach({
        system: PRACTICE_GENERATOR_SYSTEM_PROMPT,
        messages: [
          { role: "user", content: buildGenPrompt({ topic, existingStems, n: QUESTIONS_PER_REGEN }) },
        ],
        provider,
      });
      const generated = parseQuestionJSON(raw, activeFn);
      if (generated.length === 0) {
        throw new Error("The model returned no valid questions. Try again.");
      }
      setBank((prev) => ({ ...prev, [activeFn]: generated }));
    } catch (err) {
      setRegenError(err.message);
      recheckBackend();
    } finally {
      setRegenLoading(false);
    }
  };

  const restoreSeed = () => {
    resetAnswers(PRACTICE_QUESTIONS[activeFn]);
    setBank((prev) => ({ ...prev, [activeFn]: PRACTICE_QUESTIONS[activeFn] }));
  };

  const answeredCount = questions.filter((q) => revealed[q.id]).length;
  const correctCount = questions.filter(
    (q) => revealed[q.id] && answers[q.id] === q.correct
  ).length;

  return (
    <div style={styles.root}>
      <div style={styles.header}>
        <div>
          <div style={styles.title}>Practice Questions</div>
          <div style={styles.subtitle}>
            Exam-style multiple choice · organized by function · {provider === "local" ? "Claude Code (local)" : "Anthropic API"} for regeneration
          </div>
        </div>
        <div style={styles.score}>
          {answeredCount > 0 ? (
            <>
              <span style={{ color: "#d0e8d8", fontWeight: 700 }}>{correctCount}</span>
              <span style={{ color: "#666" }}> / {answeredCount} correct</span>
            </>
          ) : (
            <span style={{ color: "#555" }}>Answer to see score</span>
          )}
        </div>
      </div>

      <ProgressStrip attempts={attempts} onClear={clearProgress} />

      {/* Function tabs */}
      <div style={styles.fnTabs}>
        {TOPICS.map((t) => {
          const active = activeFn === t.id;
          return (
            <button
              key={t.id}
              disabled={regenLoading}
              onClick={() => {
                setActiveFn(t.id);
                setRegenError(null);
              }}
              style={{
                ...styles.fnTab,
                background: active ? "#0f2a1a" : "transparent",
                color: active ? "#d0e8d8" : "#888",
                borderColor: active ? t.color : "#222",
              }}
            >
              <span style={{ fontFamily: "monospace", letterSpacing: 1, fontSize: 11 }}>{t.id}</span>
              <span style={{ fontSize: 12, color: "#666", marginLeft: 8 }}>{t.weight}</span>
            </button>
          );
        })}
      </div>

      {/* Function summary + regenerate */}
      <div style={styles.topicBar}>
        <div>
          <div style={{ color: "#d0c8b8", fontSize: 14, fontWeight: 600 }}>
            {topic.label}
          </div>
          <div style={{ color: "#666", fontSize: 12, marginTop: 4 }}>
            {questions.length} question{questions.length === 1 ? "" : "s"} · {topic.questions} on the live exam
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={() => resetAnswers()} style={styles.secondaryBtn}>
            Reset answers
          </button>
          <button onClick={restoreSeed} disabled={regenLoading} style={styles.secondaryBtn}>
            Restore seed set
          </button>
          <button
            onClick={regenerate}
            disabled={regenLoading}
            style={{
              ...styles.regenBtn,
              opacity: regenLoading ? 0.5 : 1,
              cursor: regenLoading ? "not-allowed" : "pointer",
            }}
            title="Ask the coach to write a fresh set of questions for this function"
          >
            {regenLoading ? "Generating..." : "Regenerate questions"}
          </button>
        </div>
      </div>

      {showSetup && backendStatus === "unavailable" && (
        <BackendSetup provider={provider} setProvider={setProvider} onRecheck={recheckBackend} />
      )}

      {regenError && (
        <div style={styles.errorBanner}>
          <span style={{ color: "#ff6b6b" }}>⚠ {regenError}</span>
        </div>
      )}

      {/* Questions */}
      <div style={styles.qList}>
        {questions.map((q, i) => (
          <QuestionCard
            key={q.id}
            index={i + 1}
            question={q}
            chosen={answers[q.id]}
            revealed={!!revealed[q.id]}
            onPick={(c) => pickAnswer(q.id, c)}
            onSubmit={() => submitAnswer(q)}
            onExplain={() => onExplain(buildExplainPrompt(q, answers[q.id]))}
            explainDisabled={coach.isLoading}
          />
        ))}
      </div>
    </div>
  );
}

function ProgressStrip({ attempts, onClear }) {
  if (attempts.length === 0) return null;

  const stats = TOPICS.map((t) => {
    const mine = attempts.filter((a) => a.fn === t.id);
    const correct = mine.filter((a) => a.correct).length;
    return {
      ...t,
      total: mine.length,
      accuracy: mine.length > 0 ? correct / mine.length : null,
      recent: mine.slice(-RECENT_COUNT),
    };
  });
  const missing = stats.filter((s) => s.total === 0).map((s) => s.id);
  const weighted = stats.reduce((sum, s) => sum + s.accuracy * s.weightNum, 0);

  return (
    <section style={styles.progress} aria-label="Practice progress">
      <div style={styles.progressHeader}>
        <span>Your progress · {attempts.length} answered</span>
        <button onClick={onClear} style={styles.secondaryBtn}>Clear progress</button>
      </div>
      <div style={styles.progressGrid}>
        {stats.map((s) => (
          <div key={s.id}>
            <div style={styles.progressFn}>
              <span>{s.id} · {s.total} answered</span>
              <span style={styles.progressPct}>
                {s.total > 0 ? `${Math.round(s.accuracy * 100)}%` : "–"}
              </span>
            </div>
            <div style={styles.progressTrack}>
              <div style={{ height: "100%", width: `${(s.accuracy ?? 0) * 100}%`, background: "#1a9b6a" }} />
            </div>
            <div
              style={styles.recentRow}
              role="img"
              aria-label={`Last ${s.recent.length} answers: ${s.recent.filter((a) => a.correct).length} correct`}
              title="Most recent answers, oldest first. Filled is correct, outlined is incorrect."
            >
              {s.recent.map((a, i) => (
                <span
                  key={i}
                  style={{
                    width: 8,
                    border: `1px solid ${a.correct ? "#1a9b6a" : "#c05050"}`,
                    background: a.correct ? "#1a9b6a" : "transparent",
                  }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      <p style={styles.progressNote}>
        {missing.length === 0
          ? `Weighted by each function's share of the exam: ${Math.round(weighted)}%. This is practice accuracy, not a predicted score.`
          : `Answer at least one question in ${missing.join(", ")} to see an exam-weighted average.`}
      </p>
    </section>
  );
}

function QuestionCard({
  index, question, chosen, revealed, onPick, onSubmit, onExplain, explainDisabled,
}) {
  const { stem, choices, correct, explanation, topic } = question;
  const isCorrect = chosen === correct;

  return (
    <div style={styles.card}>
      <div style={styles.cardHeader}>
        <span style={styles.cardNum}>Q{String(index).padStart(2, "0")}</span>
        {topic && <span style={styles.cardTopic}>{topic}</span>}
      </div>
      <div style={styles.stem}>{stem}</div>
      <div style={styles.choices}>
        {LETTERS.map((L) => {
          const text = choices[L];
          const selected = chosen === L;
          const isRight = revealed && L === correct;
          const isWrongPick = revealed && selected && L !== correct;
          return (
            <button
              key={L}
              disabled={revealed}
              onClick={() => onPick(L)}
              style={{
                ...styles.choice,
                borderColor: isRight
                  ? "#1a6b4a"
                  : isWrongPick
                  ? "#8b1a1a"
                  : selected
                  ? "#444"
                  : "#222",
                background: isRight ? "#0f2a1a" : isWrongPick ? "#2a1010" : selected ? "#141414" : "#0e0e0e",
                cursor: revealed ? "default" : "pointer",
              }}
            >
              <span style={styles.letter}>{L}</span>
              <span style={{ flex: 1 }}>{text}</span>
              {revealed && isRight && <span style={styles.markRight}>✓</span>}
              {revealed && isWrongPick && <span style={styles.markWrong}>✗</span>}
            </button>
          );
        })}
      </div>

      {!revealed ? (
        <button
          onClick={onSubmit}
          disabled={!chosen}
          style={{
            ...styles.submitBtn,
            opacity: chosen ? 1 : 0.4,
            cursor: chosen ? "pointer" : "not-allowed",
          }}
        >
          Submit answer
        </button>
      ) : (
        <div
          style={{
            ...styles.explanation,
            borderLeftColor: isCorrect ? "#1a6b4a" : "#8b1a1a",
          }}
        >
          <div style={styles.explanationLabel}>
            {isCorrect ? "Correct" : `Answer: ${correct}`}
          </div>
          <div style={{ color: "#c8c0b0", fontSize: 13, lineHeight: 1.7 }}>{explanation}</div>
          <button
            onClick={onExplain}
            disabled={explainDisabled}
            style={{
              ...styles.explainBtn,
              opacity: explainDisabled ? 0.4 : 1,
              cursor: explainDisabled ? "not-allowed" : "pointer",
            }}
          >
            Explain with Coach
          </button>
        </div>
      )}
    </div>
  );
}

function buildGenPrompt({ topic, existingStems, n }) {
  const existingBlock =
    existingStems.length > 0
      ? `\n\nExisting questions to avoid duplicating:\n- ${existingStems.join("\n- ")}`
      : "";
  return `Generate ${n} fresh Series 7 practice questions covering function ${topic.id} — ${topic.label}.

Subtopics to draw from:
- ${topic.subtopics.join("\n- ")}

Key rules to reference where appropriate:
- ${topic.keyRules.join("\n- ")}

Include a mix of conceptual, calculation, and rule-citation items where the subtopic supports it.${existingBlock}

Return ONLY the JSON array — no prose, no code fences.`;
}

function buildExplainPrompt({ stem, choices, correct, explanation }, chosen) {
  const choiceLines = LETTERS.map((L) => `${L}. ${choices[L]}`).join("\n");
  const result =
    chosen === correct
      ? `I answered ${chosen}, which is correct.`
      : `I answered ${chosen}, but the correct answer is ${correct}.`;
  return `Help me understand this practice question.

${stem}

${choiceLines}

${result}

The explanation I was given: ${explanation}

Walk me through why ${correct} is right and why each other choice is wrong, then give me a similar example.`;
}

function isValidQuestion(q) {
  return (
    q &&
    typeof q.stem === "string" &&
    typeof q.explanation === "string" &&
    LETTERS.includes(q.correct) &&
    LETTERS.every((L) => typeof q.choices?.[L] === "string" && q.choices[L])
  );
}

function parseQuestionJSON(raw, fnId) {
  // Tolerates code fences or prose around the array
  const start = raw.indexOf("[");
  const end = raw.lastIndexOf("]");
  let parsed;
  try {
    parsed = JSON.parse(raw.slice(start, end + 1));
  } catch {
    return [];
  }
  if (!Array.isArray(parsed)) return [];

  const batch = Date.now();
  return parsed.filter(isValidQuestion).map((q, i) => ({
    id: `${fnId}-${batch}-${i}`,
    topic: typeof q.topic === "string" ? q.topic : "",
    stem: q.stem,
    choices: q.choices,
    correct: q.correct,
    explanation: q.explanation,
  }));
}

const styles = {
  root: { display: "flex", flexDirection: "column", gap: 20 },
  header: {
    display: "flex", justifyContent: "space-between", alignItems: "flex-end",
    paddingBottom: 16, borderBottom: "1px solid #1e1e1e",
  },
  title: { fontSize: 18, fontWeight: 700, color: "#f0e8d8" },
  subtitle: { fontSize: 12, color: "#555", fontFamily: "monospace", letterSpacing: 1, marginTop: 3 },
  score: { fontSize: 13, fontFamily: "monospace", letterSpacing: 1 },
  fnTabs: { display: "flex", gap: 8, flexWrap: "wrap" },
  fnTab: {
    display: "inline-flex", alignItems: "center", padding: "8px 14px",
    border: "1px solid #222", borderRadius: 2, cursor: "pointer",
    fontSize: 13, fontFamily: "Georgia, serif",
  },
  topicBar: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "12px 14px", background: "#0c0c0c", border: "1px solid #1e1e1e",
    borderRadius: 2,
  },
  secondaryBtn: {
    background: "transparent", border: "1px solid #333", color: "#888",
    padding: "7px 12px", borderRadius: 2, cursor: "pointer",
    fontSize: 11, fontFamily: "monospace", letterSpacing: 1,
  },
  regenBtn: {
    background: "#1a6b4a", color: "#fff", border: "none",
    padding: "7px 16px", borderRadius: 2,
    fontSize: 12, fontFamily: "monospace", letterSpacing: 1, fontWeight: 700,
  },
  errorBanner: {
    background: "#1a0f0f", border: "1px solid #4a1a1a", borderRadius: 2,
    padding: "12px 16px", fontSize: 13,
  },
  qList: { display: "flex", flexDirection: "column", gap: 16 },
  card: {
    background: "#0c0c0c", border: "1px solid #1e1e1e", borderRadius: 2,
    padding: 18, display: "flex", flexDirection: "column", gap: 14,
  },
  cardHeader: { display: "flex", alignItems: "center", gap: 12 },
  cardNum: {
    fontSize: 11, fontFamily: "monospace", letterSpacing: 1,
    color: "#1a6b4a", fontWeight: 700,
  },
  cardTopic: {
    fontSize: 11, fontFamily: "monospace", letterSpacing: 1, color: "#666",
    padding: "2px 8px", border: "1px solid #222", borderRadius: 2,
  },
  stem: { color: "#e8e0d0", fontSize: 14, lineHeight: 1.7 },
  choices: { display: "flex", flexDirection: "column", gap: 8 },
  choice: {
    display: "flex", alignItems: "flex-start", gap: 12,
    textAlign: "left", padding: "10px 14px",
    border: "1px solid #222", borderRadius: 2,
    color: "#c8c0b0", fontSize: 13, lineHeight: 1.55,
    fontFamily: "Georgia, serif",
  },
  letter: {
    width: 18, fontFamily: "monospace", letterSpacing: 1,
    color: "#666", fontSize: 11, paddingTop: 2, flexShrink: 0,
  },
  markRight: { color: "#1a6b4a", fontWeight: 700, fontSize: 16 },
  markWrong: { color: "#8b1a1a", fontWeight: 700, fontSize: 16 },
  submitBtn: {
    alignSelf: "flex-start",
    background: "transparent", border: "1px solid #1a6b4a", color: "#d0e8d8",
    padding: "7px 16px", borderRadius: 2,
    fontSize: 12, fontFamily: "monospace", letterSpacing: 1,
  },
  explanation: {
    borderLeft: "3px solid #1a6b4a", padding: "8px 14px",
    background: "#0a0a0a",
  },
  explanationLabel: {
    fontSize: 11, fontFamily: "monospace", letterSpacing: 1,
    color: "#888", marginBottom: 6,
  },
  explainBtn: {
    marginTop: 12, background: "transparent", border: "1px solid #1a6b4a", color: "#d0e8d8",
    padding: "6px 14px", borderRadius: 2, fontSize: 12, fontFamily: "monospace", letterSpacing: 1,
  },
  progress: {
    background: "#0c0c0c", border: "1px solid #1e1e1e", borderRadius: 2, padding: "14px 16px",
  },
  progressHeader: {
    display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14,
    color: "#d0c8b8", fontSize: 14, fontWeight: 600,
  },
  progressGrid: {
    display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 20,
  },
  progressFn: {
    display: "flex", justifyContent: "space-between", alignItems: "baseline",
    color: "#888", fontSize: 12, fontFamily: "monospace",
  },
  progressPct: { color: "#f0e8d8", fontSize: 18, fontWeight: 700 },
  progressTrack: { height: 4, background: "#1e1e1e", margin: "6px 0 8px" },
  recentRow: { display: "flex", gap: 3, height: 8 },
  progressNote: { color: "#888", fontSize: 12, lineHeight: 1.6, margin: "14px 0 0" },
};
