# CLAUDE.md

Guidance for Claude Code (and any Claude-powered assistant) working in this repo.

## What this app is

**Series 7 Coach** — a single-page React app that pairs a static Series 7 study guide with an AI chat coach. The coach is backed by Claude and tuned via a domain-specific system prompt. The app targets individual candidates studying for the FINRA General Securities Representative exam.

Stack: React 18 + Create React App (react-scripts 5). No TypeScript, no state library, no router — navigation is a single `useState` tab in `App.jsx`. No backend other than the optional local Claude Code proxy in `server/`.

## Repo map

```
src/
  App.jsx              Root + tab navigation; owns the shared useCoach() state
  index.js             CRA entry
  index.css            Global styles + markdown rendering rules
  data/examData.js     ALL exam content + COACH_SYSTEM_PROMPT + PRACTICE_QUESTIONS
                       + PRACTICE_GENERATOR_SYSTEM_PROMPT + SAMPLE_EXCHANGE.
                       Single source of truth.
  lib/coachClient.js   Shared backend client — provider routing used by both
                       useCoach and the Practice page
  hooks/useCoach.js    Coach chat state, provider choice, backend availability
  hooks/useProgress.js Log of submitted practice answers
  components/
    BackendSetup.jsx   Setup steps shown when the selected provider is unavailable
  pages/
    StudyGuide.jsx     Static reference page
    Practice.jsx       Per-function MCQ bank, regenerate, progress strip
    Coach.jsx          Chat UI, provider toggle, recent-questions panel
server/
  claude-code-proxy.js Local Node HTTP proxy that shells out to the `claude` CLI
public/index.html      CRA shell
```

One file, one responsibility. When adding features, prefer extending an existing file over creating new abstractions.

## Coach architecture

The coach supports two interchangeable backends. The user picks one via a toggle in the Coach header; the choice persists in `localStorage` under `coach.provider`.

| Provider | Path | Auth | How it runs |
|----------|------|------|-------------|
| `api` (default) | Browser → `api.anthropic.com/v1/messages` | `REACT_APP_ANTHROPIC_API_KEY` in `.env.local` | Direct fetch with `anthropic-dangerous-direct-browser-access: true` |
| `local` | Browser → `localhost:8787/chat` → `claude -p` subprocess | Whatever the local `claude` CLI already has | `npm run coach:local` in a second terminal |

Both providers receive the same `COACH_SYSTEM_PROMPT` and the full conversation transcript — switching providers mid-session is safe.

**Important invariants:**
- `COACH_SYSTEM_PROMPT` in `src/data/examData.js` is the single behavioral spec for the conversational coach. Tone, scope, redirect rules, example requirements, and calculation formatting all live there. Prefer editing that prompt over scattering logic into the hook or UI.
- `PRACTICE_GENERATOR_SYSTEM_PROMPT` in `src/data/examData.js` governs the Practice page's question generator. It enforces a strict JSON output contract — do not weaken it without also updating `parseQuestionJSON` in `Practice.jsx`.
- `src/lib/coachClient.js` is the only module that talks to a backend. Both `useCoach` and `Practice` route through `sendToCoach({ system, messages, provider })`.
- `useCoach()` is called once, in `App`, and passed down. `Practice` stays mounted while hidden. Both are deliberate: "Explain with Coach" switches tabs, and answers, generated questions, and the chat must survive that.
- `backendStatus` (`checking` | `ready` | `unavailable`) drives the no-backend state. Show `BackendSetup` when it is `unavailable` rather than letting a call fail.
- The API model always thinks, and thinking counts against `max_tokens`. Don't lower `MAX_TOKENS` to a chat-sized value.
- The proxy must keep its server-side origin check, its `127.0.0.1` binding, and the CLI flags that disable tools, MCP servers, and settings. Without them any website could drive the user's Claude Code.
- The local proxy passes conversation context as a single transcript string to `claude -p`. Each call is stateless on the CLI side; multi-turn context works because we send the full history every time.

## Persistent client state (localStorage)

| Key | Shape | Owner |
|-----|-------|-------|
| `coach.provider` | `"api"` \| `"local"` | `useCoach.js` |
| `coach.history`  | `Array<{ text: string, ts: number }>` (max 10, deduped) | `useCoach.js` |
| `coach.progress` | `Array<{ fn: "F1".."F4", correct: boolean, ts: number }>` (max 500, oldest first) | `useProgress.js` |

Keep keys namespaced under `coach.*`. If you add new persisted state, follow the same convention and clear it in the relevant reset action.

## Commands

```bash
npm start           # CRA dev server on :3000
npm run build       # production build
npm test            # CRA/Jest (no tests currently)
npm run coach:local # start the local Claude Code proxy on :8787
```

Env vars worth knowing:
- `REACT_APP_ANTHROPIC_API_KEY` — required for API mode
- `REACT_APP_COACH_PROXY_URL` — override the proxy URL (default `http://localhost:8787/chat`)
- `COACH_PROXY_PORT` — proxy listen port (default `8787`)
- `COACH_ALLOWED_ORIGINS` — comma-separated origins the proxy accepts (default: localhost and 127.0.0.1 on port 3000)
- `CLAUDE_BIN` — path to the `claude` CLI if not on `$PATH`

## Conventions

- **Styles**: inline `styles` objects at the bottom of each component file. Global rules (markdown output, animations) live in `src/index.css`. No CSS-in-JS library, no Tailwind.
- **Colors**: dark theme. Accent green `#1a6b4a`, paper-cream text `#f0e8d8` / `#d0c8b8`, background near-black. Match the existing palette when adding UI.
- **Markdown**: assistant replies render through `react-markdown`. The user side is plain text. Don't wrap user input in markdown. Tables don't render (no `remark-gfm`), so the coach prompt forbids them.
- **No new deps without a clear reason.** The app is intentionally minimal — React, ReactDOM, react-markdown, react-scripts. That's it.

## When modifying the coach's behavior

The coach's behavior is determined almost entirely by `COACH_SYSTEM_PROMPT`. Current guarantees worth preserving unless the user explicitly asks to change them:

- Always includes a concrete example / worked scenario with numbers — never purely abstract.
- Cites FINRA rule numbers where relevant.
- For options: states max gain, max loss, and breakeven explicitly.
- For calculations: shows step-by-step math.
- Off-topic or inappropriate questions are gently redirected back to Series 7 prep, not refused harshly.
- Does not give real-portfolio investment advice or guarantee exam outcomes.

If you're asked to "make the coach do X," first try extending the system prompt. Only fall back to hook/UI logic if the change is structural (new provider, streaming, tools, etc.).

## Content changes

All exam content — function weights, topic outlines, study roadmap, resources, practice questions — lives in `src/data/examData.js`. (The coach's quick prompts are in `Coach.jsx`.) That file is long but flat; prefer adding to the existing exported structures (`TOPICS`, `EXAM_FACTS`, `ROADMAP`, `RESOURCES`, etc.) over introducing new ones.

Series 7 content should track the **FINRA Series 7 Content Outline, updated October 2025**. When in doubt, flag the discrepancy rather than guessing.

## What NOT to do

- Don't commit `.env.local` or any API key, and don't deploy a build made with a key set: CRA inlines it into the bundle.
- Don't add a backend for API mode — the browser-direct pattern with `anthropic-dangerous-direct-browser-access` is intentional for this single-user local app. If the app ever needs to be deployed to multiple users, that's a larger architecture conversation, not an incremental change.
- Don't refactor `useCoach.js` into a reducer or context provider unless state complexity actually demands it. Today it doesn't.
- Don't introduce TypeScript, a router, or a UI framework mid-stream — the file-level simplicity is load-bearing for the "iterate with Claude Code" workflow this repo is built around.

## Disclaimer reminder

This app is not affiliated with FINRA. Educational use only. Any content generated by the coach should be verified against the official FINRA outline before relying on it for exam prep.
