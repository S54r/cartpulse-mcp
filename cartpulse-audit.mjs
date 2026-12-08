#!/usr/bin/env node
/**
 * CartPulse Zero-Dependency CLI — Free Shopify AI-Shopping Readiness Auditor
 * Usage: node cartpulse-audit.mjs <storefront-url>
 */

const rawTarget = process.argv[2];
if (!rawTarget || rawTarget === "-h" || rawTarget === "--help") {
  console.log("Usage: node cartpulse-audit.mjs <shopify-storefront-url>");
  console.log("Example: node cartpulse-audit.mjs allbirds.com");
  process.exit(rawTarget ? 0 : 1);
}

const apiUrl = `https://cartpulse-alpha.vercel.app/api/audit?url=${encodeURIComponent(rawTarget)}`;

try {
  const res = await fetch(apiUrl, {
    headers: { Accept: "application/json", "User-Agent": "cartpulse-cli/1.0" },
    signal: AbortSignal.timeout(20_000),
  });
  const data = await res.json();
  if (!res.ok || data.error) {
    console.error(`Audit failed: ${data.error || `HTTP ${res.status}`}`);
    process.exit(1);
  }

  console.log(`\nCartPulse AI-Shopping Readiness Audit — ${data.storeUrl}`);
  console.log(`Score: ${data.score}/100 (Grade ${data.grade})`);
  console.log(`Summary: ${data.summary}\n`);

  if (Array.isArray(data.aiCrawlers)) {
    console.log("AI Shopping Crawlers:");
    for (const c of data.aiCrawlers) {
      console.log(`  ${c.allowed ? "✓" : "✗"} ${c.bot}`);
    }
    console.log("");
  }

  if (Array.isArray(data.issues) && data.issues.length > 0) {
    console.log(`Top Issues (${data.issues.length}):`);
    for (const issue of data.issues.slice(0, 5)) {
      console.log(`  - [${issue.severity}] ${issue.title}`);
    }
    console.log("");
  }

  console.log(
    `Shareable web report: https://cartpulse-alpha.vercel.app/?url=${encodeURIComponent(rawTarget)}#audit`,
  );
  console.log(
    "Remote MCP endpoint: https://cartpulse-alpha.vercel.app/mcp\n",
  );
} catch (err) {
  console.error("Network error:", err instanceof Error ? err.message : String(err));
  process.exit(1);
}
