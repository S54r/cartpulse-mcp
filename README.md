# CartPulse MCP — Shopify Checkout QA & AI-Shopping Readiness

[![MCP Registry](https://img.shields.io/badge/MCP%20Registry-Published-047857)](https://registry.modelcontextprotocol.io/v0/servers?search=cartpulse)
[![Glama](https://img.shields.io/badge/Glama-Healthy%20Connector-10B981)](https://glama.ai/mcp/connectors?query=cartpulse)
[![Apify Store](https://img.shields.io/badge/Apify-Store%20Actor-2563EB)](https://apify.com/flamelit_grouse/cartpulse-checkout-qa)
[![License: MIT](https://img.shields.io/badge/License-MIT-slate.svg)](./LICENSE)

**CartPulse** is a remote Streamable HTTP [Model Context Protocol (MCP)](https://modelcontextprotocol.io) server and zero-dependency CLI for **Shopify storefront checkout QA** and **AI-shopping structured-data readiness**.

- **Remote MCP Endpoint:** `https://cartpulse-alpha.vercel.app/mcp` (Streamable HTTP, JSON-RPC 2.0, zero local install)
- **Live Free Web Auditor:** [https://cartpulse-alpha.vercel.app/#audit](https://cartpulse-alpha.vercel.app/#audit)
- **47-Brand Shopify DTC AI Benchmark:** [https://cartpulse-alpha.vercel.app/ai-shopping-benchmark](https://cartpulse-alpha.vercel.app/ai-shopping-benchmark)

---

## Why CartPulse?

HTTP uptime pings return `200 OK` even when a Shopify theme update or third-party app breaks **Add to Cart** on mobile—and **51% of top Shopify DTC stores** fail basic ChatGPT/Perplexity/Claude structured-data readiness checks.

CartPulse gives AI coding agents (Claude Code, Cursor, Codex, Windsurf) and e-commerce teams:
1. **`audit_storefront_static(url)` — Free (Zero Browser Compute):** Audits `robots.txt` AI shopping crawlers (`OAI-SearchBot`, `GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`), `Product` + `Offer` JSON-LD, OpenGraph price tags, `/products.json`, `/llms.txt`, and `/.well-known/ucp.json` with a `0–100` score and copy-paste Liquid fixes.
2. **`test_checkout_flow(url, device?)` — `$0.15/run` (Real Headless Chromium):** Verifies product load, variant selection, Add-to-Cart, `/cart.js` update, and Shopify Checkout handoff on mobile (`390×844`) or desktop (`1280×800`). Stops strictly before payment—never places fake orders, injects zero theme JS, and stores zero customer/order PII.
3. **`provision_session()` — Free:** Auto-provisions an anonymous agent session token and 1-click Stripe claim link with zero account signup.

---

## Quick Install (Remote MCP — No Local Server Needed)

### Claude Code
```bash
claude mcp add --transport http cartpulse https://cartpulse-alpha.vercel.app/mcp
```

### Cursor (`~/.cursor/mcp.json` or `.cursor/mcp.json`)
```json
{
  "mcpServers": {
    "cartpulse": {
      "url": "https://cartpulse-alpha.vercel.app/mcp"
    }
  }
}
```

### VS Code / Copilot (`.vscode/mcp.json`)
```json
{
  "servers": {
    "cartpulse": {
      "type": "http",
      "url": "https://cartpulse-alpha.vercel.app/mcp"
    }
  }
}
```

### OpenAI Codex CLI (`~/.codex/config.toml`)
```toml
[mcp_servers.cartpulse]
url = "https://cartpulse-alpha.vercel.app/mcp"
```

---

## Zero-Dependency CLI (Free Static AI-Shopping Audit)

Audit any Shopify storefront directly from your terminal using Node 20+:

```bash
node cartpulse-audit.mjs allbirds.com
```

Or curl the free JSON API directly:

```bash
curl -s "https://cartpulse-alpha.vercel.app/api/audit?url=allbirds.com" | jq '{score, grade, summary, aiCrawlers}'
```

---

## Autonomous Payments for `test_checkout_flow` (`$0.15/run`)

`audit_storefront_static` and `provision_session` are always **free**. Calling `test_checkout_flow` without credits returns `HTTP 402 Payment Required` with two self-serve rails:

- **x402 Micropayments (Base USDC):** Pay `$0.15` USDC on Base (`eip155:8453`) via the `X-PAYMENT` header for instant autonomous execution.
- **1-Click Stripe Claim Link:** Open the returned `claimUrl` (`/claim/:token`) to add 100 prepaid runs for `$15` (`$0.15/run`)—zero signup required.
- **Shopify App (Continuous Monitoring):** Automated hourly/15-min/10-min desktop & mobile checkout monitoring with Slack/Discord/Email alerts and 30s retry false-positive suppression at [cartpulse-alpha.vercel.app](https://cartpulse-alpha.vercel.app).

---

## Free Shopify Tools & Resources

- [Free Storefront AI-Shopping Readiness Auditor](https://cartpulse-alpha.vercel.app/#audit)
- [47-Brand Shopify DTC AI-Shopping Benchmark](https://cartpulse-alpha.vercel.app/ai-shopping-benchmark)
- [Shopify `robots.txt.liquid` AI Bot Generator](https://cartpulse-alpha.vercel.app/tools/shopify-robots-txt-ai-bots)
- [Shopify `Product` JSON-LD Liquid Builder](https://cartpulse-alpha.vercel.app/tools/shopify-product-json-ld)
- [Shopify `llms.txt` Generator (Live Catalog Import)](https://cartpulse-alpha.vercel.app/tools/shopify-llms-txt-generator)
- [Shopify AI-Shopping Readiness Checklist](https://cartpulse-alpha.vercel.app/guides/shopify-ai-shopping-readiness)
- [Guide: Fixing Broken Shopify Add-to-Cart](https://cartpulse-alpha.vercel.app/guides/shopify-add-to-cart-not-working)
- [Apify Store Actor (`flamelit_grouse/cartpulse-checkout-qa`)](https://apify.com/flamelit_grouse/cartpulse-checkout-qa)
