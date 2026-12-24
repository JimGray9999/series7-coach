// server/claude-code-proxy.js
// Local bridge from the Series 7 Coach UI to the Claude Code CLI, so the coach
// can run on your existing `claude` sign-in instead of an API key.
//
// Run:   npm run coach:local
// Needs: the `claude` CLI on $PATH (https://code.claude.com/docs)

const http = require("http");
const os = require("os");
const { spawn } = require("child_process");

const PORT = process.env.COACH_PROXY_PORT || 8787;
const CLAUDE_BIN = process.env.CLAUDE_BIN || "claude";
const ALLOWED_ORIGINS = (
  process.env.COACH_ALLOWED_ORIGINS || "http://localhost:3000,http://127.0.0.1:3000"
).split(",");
const MAX_BODY_BYTES = 1_000_000;

function buildPrompt(messages) {
  if (messages.length === 1) return messages[0].content;
  const transcript = messages
    .map((m) => `${m.role === "user" ? "User" : "Assistant"}: ${m.content}`)
    .join("\n\n");
  return `Conversation so far:\n\n${transcript}\n\nReply to the last User message. Write only the reply, with no "Assistant:" prefix.`;
}

function startClaude(system) {
  // The coach only needs text, so the CLI runs with no tools, MCP servers, or
  // personal settings, and outside the repo so its CLAUDE.md isn't loaded.
  return spawn(
    CLAUDE_BIN,
    [
      "-p",
      "--system-prompt", system,
      "--output-format", "json",
      "--tools", "",
      "--strict-mcp-config",
      "--setting-sources", "",
      "--no-session-persistence",
    ],
    { cwd: os.tmpdir(), stdio: ["pipe", "pipe", "pipe"] }
  );
}

function collectReply(child, prompt) {
  return new Promise((resolve, reject) => {
    let stdout = "";
    let stderr = "";
    child.stdout.setEncoding("utf8");
    child.stderr.setEncoding("utf8");
    child.stdout.on("data", (d) => (stdout += d));
    child.stderr.on("data", (d) => (stderr += d));
    child.on("error", (err) =>
      reject(
        err.code === "ENOENT"
          ? new Error(`Couldn't find the "${CLAUDE_BIN}" command. Is Claude Code installed?`)
          : err
      )
    );
    child.on("close", (code) => {
      let parsed;
      try {
        parsed = JSON.parse(stdout);
      } catch {
        return reject(new Error(stderr.trim() || `claude exited with code ${code}`));
      }
      if (code !== 0 || parsed.is_error) {
        return reject(new Error(parsed.result || stderr.trim() || "Claude Code returned an error"));
      }
      resolve(parsed.result);
    });
    // If the CLI exits early, the close handler reports why.
    child.stdin.on("error", () => {});
    child.stdin.end(prompt);
  });
}

async function readBody(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) throw new Error("Request is too large");
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

function isValidRequest({ system, messages }) {
  return (
    typeof system === "string" &&
    Array.isArray(messages) &&
    messages.length > 0 &&
    messages.every((m) => m && typeof m.content === "string")
  );
}

const server = http.createServer(async (req, res) => {
  const { origin } = req.headers;
  const sendJson = (status, data) => {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(data));
  };

  // CORS headers alone don't stop a request from running, so other sites are
  // rejected here, before anything reaches the CLI.
  if (!ALLOWED_ORIGINS.includes(origin)) {
    return sendJson(403, { error: "Origin not allowed" });
  }
  res.setHeader("Access-Control-Allow-Origin", origin);
  res.setHeader("Vary", "Origin");

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    });
    return res.end();
  }
  if (req.method === "GET" && req.url === "/health") return sendJson(200, { ok: true });
  if (req.method !== "POST" || req.url !== "/chat") return sendJson(404, { error: "Not found" });

  let body;
  try {
    body = await readBody(req);
  } catch (err) {
    return sendJson(400, { error: err.message });
  }
  if (!body || !isValidRequest(body)) return sendJson(400, { error: "Invalid request" });

  const child = startClaude(body.system);
  res.on("close", () => child.kill());
  try {
    sendJson(200, { content: await collectReply(child, buildPrompt(body.messages)) });
  } catch (err) {
    sendJson(500, { error: err.message });
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Claude Code proxy listening on http://localhost:${PORT}`);
  console.log(`Accepting requests from: ${ALLOWED_ORIGINS.join(", ")}`);
});
