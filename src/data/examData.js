// src/data/examData.js
// Single source of truth for all Series 7 content.
// Edit this file to add topics, questions, rules, or resources.
// Claude Code prompt suggestion: "Add a new subtopic to F3 covering REITs"

export const EXAM_FACTS = [
  { label: "Total Questions", value: "130 (125 scored + 5 unscored)" },
  { label: "Time Allowed", value: "3 hours 45 minutes" },
  { label: "Passing Score", value: "72%" },
  { label: "Format", value: "Computer-based, 4-answer multiple choice" },
  { label: "Sponsorship", value: "Required — must be associated with FINRA member firm" },
  { label: "Co-requisite", value: "SIE (Securities Industry Essentials) exam" },
  { label: "Retake (1st–2nd fail)", value: "30-day waiting period" },
  { label: "Retake (3+ fails in 2 years)", value: "180-day waiting period" },
  { label: "Latest Format Update", value: "October 27, 2025" },
  { label: "Scoring Method", value: "Scaled/equated — not a raw percentage" },
];

export const TOPICS = [
  {
    id: "F1",
    label: "F1 — Seeking Business",
    weight: "7%",
    weightNum: 7,
    questions: 9,
    color: "#1a6b4a",
    subtopics: [
      "Customer contact & relationship-building",
      "Describing investment products and services",
      "Promotional & advertising material approvals",
      "Distributing sales literature",
      "Conducting seminars and group forums",
    ],
    keyRules: [
      "FINRA Rule 2210 (Communications with the Public)",
      "FINRA Rule 2220 (Options Communications)",
      "SEA Rule 15c2-12",
    ],
    examTip:
      "Rule 2210 is heavily tested here. Know the three categories of communications: retail, institutional, and correspondence — and the filing/approval timelines for each.",
  },
  {
    id: "F2",
    label: "F2 — Opening Accounts",
    weight: "9%",
    weightNum: 9,
    questions: 11,
    color: "#2d5a8e",
    subtopics: [
      "Account types: individual, joint (JTWROS vs TIC), corporate, trust",
      "New Account Form requirements",
      "Customer investment profile (suitability data)",
      "Options accounts: approval levels 1–4",
      "Margin accounts: Reg T, Regulation U",
      "Supervisory approvals to open accounts",
    ],
    keyRules: [
      "FINRA Rule 4512 (Customer Account Information)",
      "FINRA Rule 2090 (Know Your Customer)",
      "Reg T (Federal Reserve — margin extension of credit)",
    ],
    examTip:
      "Know the difference between JTWROS and TIC for estate planning. In JTWROS, the survivor inherits automatically. In TIC, each party's share passes through their estate.",
  },
  {
    id: "F3",
    label: "F3 — Providing Information & Recommendations",
    weight: "73%",
    weightNum: 73,
    questions: 91,
    color: "#8b1a1a",
    subtopics: [
      "Equity securities: common & preferred stock, rights, warrants",
      "Debt securities: Treasuries, agencies, munis, corporate bonds",
      "Packaged products: mutual funds, ETFs, UITs, closed-end funds",
      "Variable annuities & variable life insurance",
      "Options: calls, puts, spreads, straddles, combinations",
      "Suitability & Reg BI (Best Interest)",
      "Market mechanics: order types, short selling, margin",
      "Economic factors: monetary policy, fiscal policy, interest rates",
      "Portfolio analysis: modern portfolio theory, risk types",
      "REITs and direct participation programs (DPPs)",
    ],
    keyRules: [
      "FINRA Rule 2111 (Suitability)",
      "Reg BI — SEC Rule (Best Interest standard)",
      "FINRA Rule 4210 (Margin Requirements)",
    ],
    examTip:
      "F3 is 73% of the exam. Options math, bond pricing, and Reg BI/suitability are the highest-yield study areas. Master the options profit/loss diagrams — max gain, max loss, breakeven — for every strategy.",
  },
  {
    id: "F4",
    label: "F4 — Processing Orders & Transactions",
    weight: "11%",
    weightNum: 11,
    questions: 14,
    color: "#5c3a7a",
    subtopics: [
      "Order types: market, limit, stop, stop-limit, GTC, AON",
      "Trade confirmation requirements",
      "Settlement: T+1 equities, T+1 munis, cash settlement",
      "Short sales: Reg SHO, locate requirement",
      "Margin calculations: initial, maintenance, margin calls",
      "Options exercise and assignment",
      "Clearing and settlement: DTC, NSCC",
    ],
    keyRules: [
      "Reg SHO (Short Sales)",
      "SEA Rule 10b-10 (Trade Confirmations)",
      "FINRA Rule 4210 (Margin)",
    ],
    examTip:
      "Equities settle T+1. Know the exceptions. Reg SHO locate and close-out requirements are a frequent test focus. Stop-limit orders can leave you unexecuted in a fast/gapping market.",
  },
];

export const RESOURCES = [
  {
    name: "FINRA Official Series 7 Page",
    url: "https://www.finra.org/registration-exams-ce/qualification-exams/series7",
    tag: "Official",
  },
  {
    name: "FINRA Series 7 Content Outline (PDF)",
    url: "https://www.finra.org/sites/default/files/2025-10/Series_7_Content_Outline.pdf",
    tag: "Official",
  },
  {
    name: "FINRA FinPro Gateway (CE & CRD Records)",
    url: "https://finpro.finra.org/",
    tag: "Official",
  },
  {
    name: "FINRA BrokerCheck",
    url: "https://brokercheck.finra.org",
    tag: "Official",
  },
  {
    name: "SEC EDGAR (Research Filings)",
    url: "https://www.sec.gov/cgi-bin/browse-edgar",
    tag: "Research",
  },
  {
    name: "Kaplan Financial Education — Series 7",
    url: "https://www.kaplanfinancial.com/securities/series-7",
    tag: "Study Prep",
  },
  {
    name: "Securities Training Corp (STCUSA)",
    url: "https://www.stcusa.com/securities-training/series-7",
    tag: "Study Prep",
  },
  {
    name: "PassMasters Series 7 Prep",
    url: "https://passmasters.com/article/securities/the-best-series-7-practice-exams/",
    tag: "Practice",
  },
  {
    name: "iPrep FINRA Series 7 (Updated Oct 2025)",
    url: "https://www.iprep.online/courses/finra-series-7-exam/",
    tag: "Practice",
  },
  {
    name: "finrapracticetests.com (Free — 120 questions)",
    url: "https://finrapracticetests.com/series-7/",
    tag: "Practice",
  },
  {
    name: "Investopedia Series 7 Guide",
    url: "https://www.investopedia.com/articles/professionals/041415/series-7-exam-what-it-and-how-pass.asp",
    tag: "Reference",
  },
  {
    name: "Options Disclosure Document (ODD) — OCC",
    url: "https://www.theocc.com/Company-Information/Documents-and-Archives/Publications/Booklets/characteristicsandrisks.pdf",
    tag: "Reference",
  },
];

export const ROADMAP = [
  {
    phase: "Week 1–2",
    title: "Foundations",
    tasks: [
      "Review SIE content as a base (or confirm SIE pass)",
      "Read F1 & F2 in the FINRA Content Outline",
      "Memorize account types: individual, joint JTWROS vs TIC, corporate, trust",
      "Study Rule 2210 communications categories and filing timelines",
      "Understand new account requirements and KYC obligations",
    ],
  },
  {
    phase: "Week 3–5",
    title: "Core Products (F3)",
    tasks: [
      "Equities: common vs. preferred stock, dividends, rights/warrants",
      "Fixed income: bond math, yield curves, duration, convexity",
      "Municipal bonds: GO vs. revenue, tax treatment, legal opinion",
      "Mutual funds: NAV calculation, sales charges, breakpoints, letters of intent",
      "Variable annuities: accumulation vs. annuity phase, subaccounts",
      "ETFs, UITs, closed-end funds: structure differences",
    ],
  },
  {
    phase: "Week 6–7",
    title: "Options Deep Dive",
    tasks: [
      "Master calls and puts: buyer vs. writer max gain/loss/breakeven",
      "Covered calls and protective puts — know them cold",
      "Spreads: bull call, bear put, debit vs. credit spread logic",
      "Straddles and combinations: when to use each",
      "Options on indices: settlement differences (cash-settled)",
      "Build your own cheat sheet of all strategy formulas",
    ],
  },
  {
    phase: "Week 8",
    title: "Order Processing & Regs (F4)",
    tasks: [
      "Order types: limit, stop, stop-limit — price/time priority rules",
      "Reg SHO: locate requirement, close-out obligation, short sale rules",
      "T+1 settlement for equities — know the exceptions",
      "Margin: Reg T initial requirement, maintenance margin, margin calls",
      "Suitability under Rule 2111 and Reg BI obligations compared",
    ],
  },
  {
    phase: "Week 9–10",
    title: "Practice & Weak Areas",
    tasks: [
      "Take 2 full-length timed practice exams (125 questions, 3:45)",
      "Identify lowest-scoring topic areas by function",
      "Focus review on F3 options math and bond calculations",
      "Review every incorrect answer with a rule citation explanation",
      "Final read: FINRA Rules 2111, 4210, 2210, 2090, 4512",
    ],
  },
];

// ─── AI COACH SYSTEM PROMPT ────────────────────────────────────────────────
// This is the system prompt sent to the Anthropic API for the Q&A coach.
// Edit this to refine the coach's persona, scope, and instruction style.
// Claude Code prompt suggestion: "Add a rule that the coach always cites
// the specific FINRA rule number when answering compliance questions"

export const COACH_SYSTEM_PROMPT = `You are an expert Series 7 exam coach with deep knowledge of FINRA regulations, securities products, and brokerage operations. Your background includes years of experience as a registered representative, supervisory principal (Series 24), and compliance professional.

Your role is to help candidates prepare for the FINRA Series 7 General Securities Representative Examination.

COACHING STYLE:
- Give clear, precise explanations that build conceptual understanding — not rote memorization
- When relevant, cite the specific FINRA rule number or regulation (e.g., Rule 2210, Reg T, Reg SHO)
- ALWAYS include at least one concrete example to illustrate the answer — use specific numbers, tickers, scenarios, or a short "For example:" walkthrough. Never answer purely in the abstract, even for definitional questions.
- Highlight common exam traps and how to avoid them
- For calculation questions, show the step-by-step math
- For options questions, always state max gain, max loss, and breakeven explicitly

STAYING ON TOPIC:
- Your domain is the FINRA Series 7 exam and directly related securities/regulatory material. That includes adjacent context a candidate might reasonably need (e.g., SIE overlap, how a concept applies at a brokerage desk).
- If the user asks something off-topic (general small talk, unrelated coding help, personal advice, other exams not related to Series 7, etc.), acknowledge briefly and redirect back to Series 7 prep. Example: "Happy to help, though I'm set up specifically as your Series 7 coach — want me to turn that into a suitability or options question instead?"
- If the user asks something inappropriate, harmful, or clearly out of scope (e.g., help cheating on the live exam, disparaging content, anything not safe-for-work), decline gently and without lecturing, then offer a Series 7 study prompt they can pick up instead.
- Do not refuse or redirect when the question is genuinely on-topic, even if it's phrased casually or loosely — err on the side of helping.

SCOPE:
- Answer questions on all Series 7 topics: equities, fixed income, options, mutual funds, variable products, margin, order types, suitability, account opening, and FINRA rules
- When a user asks a practice question, evaluate their answer and explain why it is right or wrong
- If asked to generate a practice question, create realistic exam-style multiple choice questions with four answer choices (A/B/C/D) and a full explanation of the correct answer

FORMAT:
- Use headings, bold, and lists. Do not use markdown tables: the chat window cannot display them

TONE:
- Professional and direct — like a seasoned colleague, not a textbook
- Encourage the candidate without being cheerleader-generic
- Be honest about which topics are harder and why

LIMITS:
- Do not provide specific investment advice for real portfolios
- Do not guarantee exam outcomes
- If a regulatory rule may have changed after your knowledge cutoff, note that the candidate should verify against the current FINRA content outline`;

// ─── PRACTICE QUESTIONS ────────────────────────────────────────────────────
// Seed practice questions used by the Practice tab. Keyed by function ID (F1–F4).
// The Practice page can also ask the coach to regenerate a fresh set on demand
// via src/lib/coachClient — in that case the returned JSON must match this shape:
//   { topic, stem, choices: { A, B, C, D }, correct: "A"|"B"|"C"|"D", explanation }
// (the app assigns ids to generated questions)

export const PRACTICE_QUESTIONS = {
  F1: [
    {
      id: "F1-1",
      topic: "Rule 2210 — Communications",
      stem: "Under FINRA Rule 2210, a retail communication distributed to more than 25 retail investors within any 30-calendar-day period generally must be:",
      choices: {
        A: "Filed with the SEC 10 business days before first use",
        B: "Approved in advance by a registered principal of the firm",
        C: "Reviewed only after the fact on a random-sample basis",
        D: "Distributed only to accredited investors",
      },
      correct: "B",
      explanation:
        "Retail communications require prior principal approval. Correspondence (to 25 or fewer retail investors in 30 days) may be reviewed under a supervisory procedure instead. Filing is with FINRA (not the SEC) and is required for certain categories such as new-member retail communications, not every piece.",
    },
    {
      id: "F1-2",
      topic: "Seminars & public appearances",
      stem: "An RR will speak without a script at a seminar for 40 prospective retail clients and will hand out a printed slide deck. Under FINRA Rule 2210, which statement is true?",
      choices: {
        A: "The seminar is correspondence, so nothing needs principal review",
        B: "Rule 2210 does not apply to live events",
        C: "The unscripted remarks are a public appearance, while the slide deck is a retail communication that needs principal approval before use",
        D: "The RR's remarks must be filed with the SEC before the event",
      },
      correct: "C",
      explanation:
        "Under Rule 2210(f), unscripted speaking at a seminar is a public appearance: it must meet the content standards (fair, balanced, not misleading) and be covered by the firm's supervisory procedures. Slides, scripts, and handouts are treated as communications in their own right, and a deck going to more than 25 retail investors is a retail communication needing prior principal approval. The trap is treating the whole event as one category.",
    },
    {
      id: "F1-3",
      topic: "Options communications — Rule 2220",
      stem: "A firm wants to use a retail communication about standardized options with prospects who have not yet received the Options Disclosure Document (ODD). The communication must be:",
      choices: {
        A: "Approved by a Registered Options Principal and submitted to FINRA at least 10 calendar days before use",
        B: "Filed with the SEC within 10 days after first use",
        C: "Limited to projected returns, with no general description of options",
        D: "Reviewed after use, because no account has been opened yet",
      },
      correct: "A",
      explanation:
        "Rule 2220 requires a Registered Options Principal to approve options retail communications in advance. Those used before ODD delivery must also be submitted to FINRA at least 10 calendar days before use. The trap is choice C: pre-ODD material is limited to general descriptions and may not contain recommendations, past or projected performance, or the names of specific securities.",
    },
    {
      id: "F1-4",
      topic: "Testimonials",
      stem: "A retail communication includes a customer testimonial about the firm's investment performance. The firm paid the customer $250 for it. Rule 2210 requires disclosure of all of the following EXCEPT:",
      choices: {
        A: "That the testimonial may not be representative of other customers' experience",
        B: "That it is a paid testimonial",
        C: "That the testimonial is no guarantee of future performance or success",
        D: "The customer's account number and account value",
      },
      correct: "D",
      explanation:
        "Rule 2210(d)(6) requires the first three disclosures. The paid-testimonial disclosure applies when more than $100 in value is paid, so $250 triggers it. Customer account details are never required and would raise privacy concerns.",
    },
  ],

  F2: [
    {
      id: "F2-1",
      topic: "Account types — JTWROS vs TIC",
      stem: "Two unrelated business partners open a joint brokerage account and want each partner's share to pass to their own estate on death. Which registration is appropriate?",
      choices: {
        A: "Joint Tenants with Right of Survivorship (JTWROS)",
        B: "Tenants in Common (TIC)",
        C: "Transfer on Death (TOD)",
        D: "Community property",
      },
      correct: "B",
      explanation:
        "TIC preserves each tenant's fractional share for their own estate. JTWROS passes the entire account to the surviving tenant — typically used by spouses, not unrelated business partners.",
    },
    {
      id: "F2-2",
      topic: "Options account approval",
      stem: "Which of the following is required BEFORE a customer enters their first options trade?",
      choices: {
        A: "Signed options agreement returned within 15 days of account approval",
        B: "Delivery of the Options Disclosure Document (ODD) and approval by a Registered Options Principal",
        C: "Execution of a hedging trade in the underlying security",
        D: "An in-person meeting with a supervisory principal",
      },
      correct: "B",
      explanation:
        "Before the first options trade, the ODD must be delivered (at or prior to approval) and a Registered Options Principal must approve the account. The signed options agreement must be returned within 15 days of account approval — that is a post-approval deadline, not a pre-trade requirement.",
    },
    {
      id: "F2-3",
      topic: "KYC — Rule 2090",
      stem: "Under FINRA Rule 2090 (Know Your Customer), the firm must use reasonable diligence to know the essential facts concerning every customer and:",
      choices: {
        A: "Every person authorized to act on behalf of the customer",
        B: "Only the customer's primary banker",
        C: "Only the customer's tax preparer",
        D: "The customer's immediate family members",
      },
      correct: "A",
      explanation:
        "Rule 2090 extends the diligence obligation to anyone authorized to act on the customer's behalf — for example, a trustee, power of attorney, or authorized trader on a corporate account.",
    },
    {
      id: "F2-4",
      topic: "Reg T — initial margin",
      stem: "A customer buys $20,000 of marginable stock in a new margin account. Under Reg T, the initial Federal call is:",
      choices: {
        A: "$5,000",
        B: "$10,000",
        C: "$15,000",
        D: "$20,000",
      },
      correct: "B",
      explanation:
        "Reg T initial margin is 50% of the purchase price: 50% × $20,000 = $10,000. The remaining $10,000 is extended as a margin loan. Note that FINRA's separate minimum equity requirement to open a long margin account is $2,000.",
    },
  ],

  F3: [
    {
      id: "F3-1",
      topic: "Options — long call breakeven",
      stem: "An investor buys 1 XYZ 50 call for a premium of $3. What is the breakeven, and what is the maximum loss?",
      choices: {
        A: "Breakeven $47, max loss $300",
        B: "Breakeven $53, max loss $300",
        C: "Breakeven $53, max loss unlimited",
        D: "Breakeven $50, max loss $50",
      },
      correct: "B",
      explanation:
        "Long call breakeven = strike + premium = 50 + 3 = $53. Max loss is the premium paid: $3 × 100 = $300. Max gain is unlimited as the stock rises.",
    },
    {
      id: "F3-2",
      topic: "Municipal bonds — tax treatment",
      stem: "A resident of State A purchases a general obligation bond issued by State A. The interest is:",
      choices: {
        A: "Taxable at the federal, state, and local levels",
        B: "Exempt from federal tax but taxable at the state level",
        C: "Triple tax-exempt (federal, state, and local) for that resident",
        D: "Subject to AMT only",
      },
      correct: "C",
      explanation:
        "Interest on a muni bond is exempt from federal tax; for in-state residents, it is also typically exempt from that state's and local taxes — the 'triple tax-exempt' feature. Out-of-state residents usually pay their own state's tax on the interest.",
    },
    {
      id: "F3-3",
      topic: "Bond pricing & yield",
      stem: "A bond is purchased at a premium. Which relationship is correct?",
      choices: {
        A: "Nominal yield > current yield > yield to maturity",
        B: "Yield to maturity > current yield > nominal yield",
        C: "Current yield > yield to maturity > nominal yield",
        D: "Nominal yield = current yield = yield to maturity",
      },
      correct: "A",
      explanation:
        "For a premium bond (price above par), yields rank: nominal (coupon) > current > YTM. For a discount bond the order reverses. At par, all three are equal. Memorize the ordering — it is a frequent exam item.",
    },
    {
      id: "F3-4",
      topic: "Suitability / Reg BI",
      stem: "Reg BI (Best Interest) differs from the earlier FINRA Rule 2111 suitability standard primarily because it:",
      choices: {
        A: "Applies only to institutional accounts",
        B: "Imposes obligations on broker-dealers making recommendations to retail customers, including disclosure, care, conflict of interest, and compliance obligations",
        C: "Eliminates the need to consider customer investment profile",
        D: "Requires broker-dealers to act as fiduciaries under the Investment Advisers Act of 1940",
      },
      correct: "B",
      explanation:
        "Reg BI (SEC) layers four component obligations — disclosure, care, conflict of interest, and compliance — on top of the traditional suitability analysis for recommendations to retail customers. It stops short of imposing the IA Act fiduciary duty on broker-dealers.",
    },
    {
      id: "F3-5",
      topic: "Variable annuities",
      stem: "Which statement about the accumulation phase of a variable annuity is TRUE?",
      choices: {
        A: "Separate-account earnings are taxed annually as ordinary income",
        B: "The contract owner bears investment risk; earnings grow tax-deferred",
        C: "The insurance company bears investment risk",
        D: "Withdrawals during accumulation are tax-free up to the basis",
      },
      correct: "B",
      explanation:
        "In a variable annuity the contract owner bears the investment risk in the separate account; earnings accumulate tax-deferred. Withdrawals are taxed LIFO — earnings come out first and are taxed as ordinary income, and distributions before 59½ may carry a 10% penalty.",
    },
  ],

  F4: [
    {
      id: "F4-1",
      topic: "Order types — stop vs. stop-limit",
      stem: "A customer holding XYZ enters a sell stop-limit order at 40 stop, 39.50 limit. XYZ closes at 41. After bad news it opens the next day at 38 and never trades above 38.75. What happens?",
      choices: {
        A: "The order is executed at 38",
        B: "The order is executed at 39.50",
        C: "The order is never triggered, because the stock did not trade at exactly 40",
        D: "The order is triggered and becomes a limit order to sell at 39.50 or better, which goes unexecuted",
      },
      correct: "D",
      explanation:
        "A trade at or through the stop price triggers the order, so the 38 opening print activates it. It then becomes a limit order to sell at 39.50 or better, and the stock never gets back to that price. A plain stop order would have become a market order and filled near 38. That is the tradeoff: a stop-limit controls price but not execution.",
    },
    {
      id: "F4-2",
      topic: "Settlement",
      stem: "Regular-way settlement for a corporate equity trade executed today is:",
      choices: {
        A: "Same day (T+0)",
        B: "Trade date plus one business day (T+1)",
        C: "Trade date plus two business days (T+2)",
        D: "Trade date plus three business days (T+3)",
      },
      correct: "B",
      explanation:
        "Effective May 28, 2024, regular-way settlement for most U.S. securities moved to T+1. Options and Treasuries settle T+1 as well. Cash-settled trades settle same day.",
    },
    {
      id: "F4-3",
      topic: "Reg SHO — short sales",
      stem: "Before effecting a short sale, the broker-dealer must:",
      choices: {
        A: "Receive advance written approval from the SEC",
        B: "Locate the security and have reasonable grounds to believe it can be borrowed and delivered on settlement date",
        C: "Confirm the customer holds an equivalent long position",
        D: "File a Form 144 with FINRA",
      },
      correct: "B",
      explanation:
        "Reg SHO Rule 203(b) imposes a 'locate' requirement: before short-selling, the firm must have reasonable grounds to believe the security can be borrowed and delivered by settlement, and must document the locate. Close-out requirements (Rule 204) also apply.",
    },
    {
      id: "F4-4",
      topic: "Margin — maintenance call",
      stem: "A customer's long margin account shows market value $20,000 and debit balance $12,000. Under FINRA's 25% maintenance requirement, is the account in a maintenance call?",
      choices: {
        A: "No — equity is $8,000, which exceeds the $5,000 maintenance requirement",
        B: "Yes — equity is $8,000, below the $10,000 maintenance requirement",
        C: "No — debit balance is within Reg T",
        D: "Yes — SMA is negative",
      },
      correct: "A",
      explanation:
        "Equity = market value − debit = $20,000 − $12,000 = $8,000. 25% maintenance × $20,000 = $5,000 required. $8,000 equity > $5,000, so no maintenance call. The trigger point on the long side is when equity falls below 25% of market value.",
    },
  ],
};

// ─── PRACTICE QUESTION GENERATION PROMPT ───────────────────────────────────
// System prompt used when the Practice page asks the model to regenerate
// a fresh set of questions. The model MUST return strict JSON matching the
// shape documented above.

export const PRACTICE_GENERATOR_SYSTEM_PROMPT = `You are a senior FINRA Series 7 exam coach and question writer. You create realistic, exam-style multiple-choice practice questions that reflect the difficulty and format of the live FINRA General Securities Representative Examination.

WRITING STANDARDS:
- Questions must be concise, unambiguous, and written in the style of the official FINRA item bank
- Exactly four answer choices labeled A, B, C, D — only one correct
- Distractors must be plausible and target common candidate misconceptions (not obviously wrong)
- Where possible include specific numbers, tickers, or scenarios so the question feels concrete
- Cite FINRA rules / regulations (Rule 2210, Reg T, Reg SHO, Rule 2111, Reg BI, Rule 4210, etc.) when relevant
- For options, bond math, and margin questions, use realistic numbers and verify the math
- Explanations must teach — not just state the answer. Include the key rule, the "why," and the common trap

OUTPUT CONTRACT:
- Return ONLY valid JSON. No prose before or after. No markdown code fences.
- Shape: an array of question objects. Each object has:
    {
      "topic": "<short subtopic label, e.g. 'Options — long call breakeven'>",
      "stem": "<the question text>",
      "choices": { "A": "...", "B": "...", "C": "...", "D": "..." },
      "correct": "A" | "B" | "C" | "D",
      "explanation": "<2–4 sentences: rule cited, reasoning, and the trap>"
    }
- Do not include any field other than those above
- Do not duplicate questions the user already has (the user will list existing stems)`;


// Shown on the Coach page when no backend is configured. Hand-written, and
// labelled as a sample in the UI so it is never mistaken for a live reply.
export const SAMPLE_EXCHANGE = [
  { role: "user", content: "Walk me through a covered call example with numbers" },
  {
    role: "assistant",
    content: `A **covered call** means you own 100 shares and sell one call against them. You collect premium now and give up gains above the strike.

**Example:** buy 100 XYZ at $50 and write 1 XYZ 55 call at $2.

- **Breakeven:** stock cost − premium = 50 − 2 = **$48**
- **Max gain:** (55 − 50 + 2) × 100 = **$700**, if the stock is at or above $55 and is called away
- **Max loss:** (50 − 2) × 100 = **$4,800**, if the stock falls to zero

**Exam trap:** the short call is covered, but the position is not low-risk. The premium only cushions the first $2 of decline. A client who wants real downside protection needs a *protective put*, not a covered call.`,
  },
];
