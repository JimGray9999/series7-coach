// src/components/BackendSetup.jsx
// Explains how to connect a model backend. Shown on the Coach and Practice
// pages when the selected provider isn't available.

const SETUP = {
  api: {
    title: "Add an API key to use the live coach",
    steps: [
      <>Copy <code>.env.example</code> to <code>.env.local</code></>,
      <>Set <code>REACT_APP_ANTHROPIC_API_KEY</code> to your key</>,
      <>Restart <code>npm start</code></>,
    ],
    otherLabel: "Use Claude Code instead",
    other: "local",
  },
  local: {
    title: "Start the local proxy to use Claude Code",
    steps: [
      <>Install Claude Code and sign in</>,
      <>Run <code>npm run coach:local</code> in a second terminal</>,
      <>Choose "Check again" below</>,
    ],
    otherLabel: "Use an API key instead",
    other: "api",
  },
};

export function BackendSetup({ provider, setProvider, onRecheck }) {
  const setup = SETUP[provider];
  return (
    <section style={styles.panel} className="backendSetup" aria-label="Coach setup">
      <div style={styles.title}>{setup.title}</div>
      <p style={styles.body}>
        The study guide and the built-in practice questions work without it.
      </p>
      <ol style={styles.steps}>
        {setup.steps.map((step, i) => (
          <li key={i}>{step}</li>
        ))}
      </ol>
      <div style={styles.actions}>
        {provider === "local" && (
          <button onClick={onRecheck} style={styles.primaryBtn}>Check again</button>
        )}
        <button onClick={() => setProvider(setup.other)} style={styles.secondaryBtn}>
          {setup.otherLabel}
        </button>
      </div>
    </section>
  );
}

const styles = {
  panel: {
    background: "#0f1a12", border: "1px solid #1a4a2a", borderRadius: 2, padding: "18px 20px",
  },
  title: { color: "#f0e8d8", fontSize: 15, fontWeight: 700 },
  body: { color: "#999", fontSize: 13, lineHeight: 1.6, margin: "6px 0 10px" },
  steps: { color: "#d0c8b8", fontSize: 13, lineHeight: 1.9, margin: "0 0 14px", paddingLeft: 20 },
  actions: { display: "flex", gap: 8 },
  primaryBtn: {
    background: "#1a6b4a", color: "#fff", border: "1px solid #1a6b4a", padding: "7px 14px",
    borderRadius: 2, cursor: "pointer", fontSize: 12, fontFamily: "monospace",
  },
  secondaryBtn: {
    background: "transparent", color: "#aaa", border: "1px solid #333", padding: "7px 14px",
    borderRadius: 2, cursor: "pointer", fontSize: 12, fontFamily: "monospace",
  },
};
