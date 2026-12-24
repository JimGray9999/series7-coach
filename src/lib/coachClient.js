// src/lib/coachClient.js
// The only module that talks to a model backend. Two providers, one contract:
//   sendToCoach({ system, messages, provider }) → Promise<string>
//   checkBackend(provider) → Promise<boolean>

const API_URL = "https://api.anthropic.com/v1/messages";
const MODEL = "claude-sonnet-5-6";
// Thinking is always on for this model and counts against max_tokens.
const MAX_TOKENS = 16000;

const PROVIDER_KEY = "coach.provider";
const DEFAULT_PROVIDER = "api";

const LOCAL_PROXY_URL =
  process.env.REACT_APP_COACH_PROXY_URL || "http://localhost:8787/chat";

export function readStoredProvider() {
  const v = window.localStorage.getItem(PROVIDER_KEY);
  return v === "local" || v === "api" ? v : DEFAULT_PROVIDER;
}

export function writeStoredProvider(provider) {
  window.localStorage.setItem(PROVIDER_KEY, provider);
}

function getApiKey() {
  const key = process.env.REACT_APP_ANTHROPIC_API_KEY;
  return key && key !== "your_api_key_here" ? key : null;
}

export async function checkBackend(provider) {
  if (provider === "api") return getApiKey() !== null;
  try {
    const response = await fetch(new URL("/health", LOCAL_PROXY_URL));
    return response.ok;
  } catch {
    return false;
  }
}

async function callAnthropicAPI({ system, messages }) {
  const apiKey = getApiKey();
  if (!apiKey) throw new Error("No Anthropic API key is configured.");

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: MAX_TOKENS,
      output_config: { effort: "medium" },
      system,
      messages,
    }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data?.error?.message || `API error: ${response.status}`);
  }
  if (data.stop_reason === "refusal") {
    throw new Error("The model declined to answer that. Try rephrasing it.");
  }
  if (data.stop_reason === "max_tokens") {
    throw new Error("The reply was cut off before it finished. Try a narrower question.");
  }
  return data.content
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("");
}

async function callLocalProxy({ system, messages }) {
  let response;
  try {
    response = await fetch(LOCAL_PROXY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ system, messages }),
    });
  } catch {
    throw new Error("Couldn't reach the local proxy. Start it with: npm run coach:local");
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data?.error || `Proxy error: ${response.status}`);
  }
  return data.content;
}

export async function sendToCoach({ system, messages, provider }) {
  const call = provider === "local" ? callLocalProxy : callAnthropicAPI;
  const text = await call({ system, messages });
  if (!text) throw new Error("The model returned an empty reply. Try again.");
  return text;
}
