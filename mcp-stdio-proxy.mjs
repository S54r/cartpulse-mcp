#!/usr/bin/env node
/**
 * CartPulse Thin MCP Stdio-to-HTTP Bridge (Zero Dependencies)
 * Forwards MCP JSON-RPC 2.0 stdio messages in order to the hosted CartPulse Streamable HTTP endpoint.
 */
import readline from "node:readline";

const ENDPOINT = (
  process.env.CARTPULSE_MCP_URL || "https://cartpulse-alpha.vercel.app/mcp"
).trim();
const API_KEY = process.env.CARTPULSE_API_KEY?.trim() || "";
const SESSION_TOKEN = process.env.CARTPULSE_SESSION_TOKEN?.trim() || "";

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

async function handleLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return;

  let msg;
  try {
    msg = JSON.parse(trimmed);
  } catch {
    process.stdout.write(
      JSON.stringify({
        jsonrpc: "2.0",
        id: null,
        error: { code: -32700, message: "Parse error" },
      }) + "\n",
    );
    return;
  }

  if (
    (msg.id === undefined || msg.id === null) &&
    typeof msg.method === "string" &&
    msg.method.startsWith("notifications/")
  ) {
    return;
  }

  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
    "User-Agent": "cartpulse-mcp-stdio-bridge/1.0",
  };
  if (API_KEY) headers.Authorization = `Bearer ${API_KEY}`;
  if (SESSION_TOKEN) headers["X-CartPulse-Session"] = SESSION_TOKEN;

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers,
      body: JSON.stringify(msg),
      signal: AbortSignal.timeout(45_000),
    });
    const text = await res.text();
    if (!text.trim()) return;
    const parsed = JSON.parse(text);
    process.stdout.write(JSON.stringify(parsed) + "\n");
  } catch (err) {
    if (msg.id !== undefined) {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: "2.0",
          id: msg.id,
          error: {
            code: -32603,
            message: err instanceof Error ? err.message : "Upstream MCP request failed",
          },
        }) + "\n",
      );
    }
  }
}

let queue = Promise.resolve();
rl.on("line", (line) => {
  queue = queue.then(() => handleLine(line));
});
