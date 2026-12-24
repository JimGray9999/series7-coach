# Series 7 Coach

A study app for the FINRA Series 7 exam with an AI tutor and an AI question writer, built with React and Claude.

It pairs securities industry knowledge with practical AI integration: the domain expertise shapes both the study content and the rules the AI works within. The content is built on the credentials of a registered securities professional who previously held the Series 7, 24, 4, 53, 55, 65, and 66, with hands-on experience at E*TRADE, LPL Financial (Supervisory Principal), FolioFN, Ally Invest, and FINRA directly.

![Practice page showing progress by exam function and a multiple-choice question](docs/practice.jpg)

## What it does

- **Study Guide:** the four exam functions, their weights, key rules, a 10-week roadmap, and resources.
- **Practice:** multiple-choice questions for each function, with explanations. Claude can write a new set on request.
- **AI Coach:** a multi-turn tutor that works through calculations, cites rules, and always gives an example.
- **Explain with Coach:** sends a practice question, your answer, and the correct answer to the coach for a walkthrough.
- **Progress:** accuracy by function and your last ten answers, plus an average weighted by each function's share of the exam.

The Study Guide, the built-in questions, and progress tracking work with no API key.

![AI Coach explaining a practice question](docs/coach.jpg)

## How the AI integration works

```
Practice ──┐                           ┌── Anthropic API (your key)
           ├── src/lib/coachClient.js ─┤
AI Coach ──┘                           └── local proxy ── Claude Code CLI (your sign-in)
```

- **Two interchangeable backends.** Every model call goes through one function, `sendToCoach()`. You switch between the Anthropic API and a local Claude Code install in the UI, and the rest of the app doesn't change.
- **Domain rules live in the prompt.** The coach must state max gain, max loss, and breakeven for options, show each step of a calculation, and steer off-topic questions back to the exam. It won't give advice on real portfolios.
- **Generated questions are checked before they are shown.** The generator is asked for JSON in a fixed shape. The app drops any question with a missing choice or an invalid answer key, so a malformed reply can't mark the wrong choice as correct.
- **The local proxy is locked down.** It listens only on your machine, rejects requests from other websites, and runs the CLI with no tools, MCP servers, or personal settings.
- **It degrades clearly.** With no backend available, the app shows setup steps and a labelled sample exchange instead of an error.

The checks cover the format of generated questions, not their accuracy. Verify AI-written content against the FINRA rules.

## Quick start

```bash
git clone https://github.com/JimGray9999/series7-coach.git
cd series7-coach
npm install
npm start
```

The app opens at `http://localhost:3000`. To turn on the AI features, choose one backend.

### Option A: Anthropic API

```bash
cp .env.example .env.local
```

Set `REACT_APP_ANTHROPIC_API_KEY` in `.env.local` to a key from the [Claude Console](https://console.anthropic.com), then restart `npm start`.

> **Local use only.** Create React App compiles this key into the browser bundle, where anyone who loads the page can read it. Never deploy a build made with a key set.

### Option B: Claude Code

This needs no API key. Install [Claude Code](https://code.claude.com/docs), sign in, and run the proxy in a second terminal:

```bash
npm run coach:local
```

Then select **Claude Code** at the top of the AI Coach page. Messages still go to Anthropic's models through your Claude Code account.

| Variable | Default | Purpose |
|----------|---------|---------|
| `COACH_PROXY_PORT` | `8787` | Port the proxy listens on |
| `COACH_ALLOWED_ORIGINS` | `http://localhost:3000,http://127.0.0.1:3000` | Origins allowed to call the proxy |
| `CLAUDE_BIN` | `claude` | Path to the Claude Code CLI |
| `REACT_APP_COACH_PROXY_URL` | `http://localhost:8787/chat` | Where the app looks for the proxy |

## Project structure

```
src/
  App.jsx                      Tab navigation; owns the shared coach state
  data/examData.js             Exam content, practice questions, and AI prompts
  lib/coachClient.js           The only module that calls a model
  hooks/useCoach.js            Conversation, backend choice, and availability
  hooks/useProgress.js         Saved practice results
  components/BackendSetup.jsx  Setup steps shown when no backend is available
  pages/                       StudyGuide, Practice, Coach
server/
  claude-code-proxy.js         Local bridge to the Claude Code CLI
```

The app was built with Claude Code. [CLAUDE.md](CLAUDE.md) holds the architecture notes and conventions it works from.

## Content reference

All exam content is based on the official FINRA Series 7 Content Outline (updated October 2025).

**Exam structure:**
| Function | Description | Weight | Questions |
|----------|-------------|--------|-----------|
| F1 | Seeking Business | 7% | 9 |
| F2 | Opening Accounts | 9% | 11 |
| F3 | Providing Information & Recommendations | 73% | 91 |
| F4 | Processing Orders & Transactions | 11% | 14 |

**Key facts:** 125 scored questions + 5 unscored, 3h45m, 72% passing score, firm sponsorship required, SIE co-requisite.

## Possible next steps

- Stream coach replies as they are written
- Timed, full-length practice exams
- Flashcards with spaced repetition
- Automated tests for question parsing and the proxy

## Disclaimer

This application is not affiliated with, endorsed by, or approved by FINRA. Content is for educational purposes only. Always verify regulatory information against the current official FINRA content outline at [finra.org](https://www.finra.org/registration-exams-ce/qualification-exams/series7).
