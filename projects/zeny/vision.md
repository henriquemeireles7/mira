# Zeny: technical architecture for zero-config AI agent hosting

**Zeny can deliver a fully working Telegram AI agent in under 5 minutes with a single user input — a bot token — by combining Hetzner's $4/month API-provisioned VPS, a stripped-down 200MB NanoClaw agent, and Stripe webhook-triggered automation.** This architecture yields **65–76% gross margins** at $29–49/month price points while filling a clear market gap: no existing product offers truly zero-config AI agent hosting for non-technical users. The competitive landscape is fragmented between developer-focused 1-click templates and expensive managed platforms, creating a "WordPress-hosting moment" for AI agents.

---

## The provisioning pipeline: one API call to a running agent

The entire Zeny backend reduces to a surprisingly simple chain: Stripe `invoice.paid` webhook → Hetzner Cloud API `POST /v1/servers` → cloud-init bootstraps Docker + NanoClaw → `setWebhook` call connects Telegram. No infrastructure-as-code tools, no container orchestrators, no SSH.

**Hetzner Cloud is the clear infrastructure winner.** Its API accepts a single POST request that creates a VPS and executes a cloud-init script on first boot — all in one call. The `user_data` field takes plain-text YAML (no Base64 encoding, unlike Vultr and Linode), and a CX22 instance (2 vCPU, 4GB RAM) costs just **~$4.06/month** with 20TB of included transfer. That's 5–6x cheaper than equivalent DigitalOcean, Vultr, or Linode instances at ~$24/month. Hetzner also offers US datacenter locations (Ashburn, Hillsboro) alongside its EU presence.

The cloud-init script handles everything automatically on first boot:

```yaml
#cloud-config
packages:
  - docker.io
runcmd:
  - systemctl enable docker && systemctl start docker
  - sleep 10
  - docker pull registry.zeny.app/nanoclaw:latest
  - docker run -d --restart=always -p 443:443
    -e TELEGRAM_TOKEN=${BOT_TOKEN}
    -e LLM_PROVIDER=${PROVIDER}
    -e WEBHOOK_URL=https://${USER_ID}.bots.zeny.app/webhook
    registry.zeny.app/nanoclaw:latest
```

**Direct API calls beat IaC tools for this use case.** Terraform and Pulumi both require state file management per user — a scaling nightmare for thousands of single-server deployments. SkyPilot targets GPU/ML workloads entirely. A simple `fetch()` call to `api.hetzner.cloud/v1/servers` from Zeny's Node.js backend is the right abstraction level. The server boots, cloud-init installs Docker, pulls the NanoClaw image, and starts the container. **Total provisioning time: 2–5 minutes.**

DigitalOcean serves as a strong secondary provider for global coverage (15+ regions vs. Hetzner's 5), and its marketplace already offers Docker pre-installed images. But the **6x cost premium** means Hetzner should be default, with DigitalOcean available for users needing specific geographic regions.

---

## NanoClaw strips 80–90% of a full agent framework

A full OpenClaw installation (the open-source AI agent with **247,000+ GitHub stars**) includes 20+ channel adapters, browser automation via Playwright, multi-agent routing, voice mode, companion apps, and a WebSocket gateway server. It needs 2 vCPU and 4GB RAM minimum. NanoClaw keeps three components and eliminates everything else.

**The minimal architecture is three modules plus a plugin loader:**

| Component | Implementation | Purpose |
|-----------|---------------|---------|
| Telegram adapter | grammY v1.41+ | Receive/send messages via webhook |
| LLM adapter | Anthropic SDK or OpenAI SDK | Single-provider API calls |
| Memory manager | SQLite (`better-sqlite3`) + sliding window | Persistent + working memory |
| Plugin loader | Simple TypeScript interface | Extensibility for skills |

**Estimated runtime footprint: 100–200MB RAM** — Node.js base (~40MB) + grammY (~8MB) + SQLite (~4MB) + LLM SDK (~8MB) + plugins (~20MB). This runs comfortably on a **1 vCPU / 1GB RAM** instance, though the 2 vCPU / 4GB CX22 provides generous headroom for growth and multiple concurrent conversations.

**grammY is the recommended Telegram framework** over Telegraf and node-telegram-bot-api. It's natively written in TypeScript with complete type inference, actively maintained (v1.41.1), and — critically — already used by OpenClaw's own Telegram adapter, validating production readiness. A GitHub project called NanoGemClaw already demonstrates this exact architecture pattern (grammY + LLM + plugins), confirming feasibility.

For memory, a **two-tier approach** works best. A sliding window of the last 20–50 messages stays in-memory for fast context building, while SQLite persists all messages, user facts, and periodic conversation summaries. SQLite is zero-config, runs embedded (no separate server process), stores everything in a single `.db` file, and uses only ~4MB of RAM. PostgreSQL and Redis are unnecessary complexity for a single-user bot. If semantic search is ever needed, the `sqlite-vec` extension adds vector capabilities without changing the database engine.

The total NanoClaw codebase should be **under 2,000 lines of TypeScript** with just **4 npm dependencies**: `grammy`, `@anthropic-ai/sdk` (or `openai`), `better-sqlite3`, and `dotenv`.

---

## The competitive landscape has a clear gap

The AI agent hosting market is fragmenting rapidly but remains developer-focused. A clear spectrum exists:

**Budget tier** ($6–25/month): Hostinger and DigitalOcean offer 1-click VPS templates for OpenClaw, but users still need SSH knowledge, API key configuration, and reverse proxy setup. Contabo has a dedicated OpenClaw page with 4 pricing tiers but manual installation. These solutions reduce setup from 10 hours to 2 hours — still far from zero-config.

**Managed tier** ($20–100/month): HostedClaws claims "only truly managed AI agent service" at $40–100/month with bundled AI credits. Fleek offers one-click ElizaOS deployment at $20/month targeting Web3 users. xCloud charges from $24/month. Eliza Cloud (by the ElizaOS creators) provides a visual agent builder with CLI deployment. **None of these handles the complete lifecycle** — users still connect their own API keys, configure messaging platforms separately, and troubleshoot webhook failures alone.

**Enterprise tier**: AWS Bedrock AgentCore, Microsoft Foundry Agent Service, and Google Cloud Run support AI agents but target engineering teams with complex infrastructure needs.

**The white space Zeny occupies**: a single subscription covering server + deployment + Telegram configuration + monitoring, where a non-technical user's only action is pasting one bot token. No existing product combines all of: use-case-first onboarding (not "pick a framework"), all-inclusive billing, automated messaging platform setup, and ongoing management for non-technical users. The typical self-hosting process requires **12 distinct steps** and **2–10 hours** of setup time — Zeny compresses this to 1 step and 4 minutes.

---

## Onboarding UX: the BotFather bottleneck and how to solve it

The single unavoidable friction point is Telegram bot creation. **BotFather cannot be automated or bypassed** — Telegram deliberately requires human interaction as an anti-spam measure. There is no API to create bots programmatically, and using MTProto client APIs to message BotFather violates Telegram's Terms of Service.

The minimum user input for the entire Zeny flow is therefore **one string: the Telegram bot token** (format: `123456789:ABCdefGHIjklMNOpqrsTUVwxyz`). Everything else — VPS provisioning, Docker deployment, SSL certificates, webhook configuration, bot command setup — is fully automatable.

**The optimal 7-step onboarding flow targets under 4 minutes:**

1. **Sign up** (30s): Social login via Google/GitHub, single page
2. **Pay** (60s): Stripe Checkout with one highlighted plan
3. **Create Telegram bot** (90s): In-app guided panel with deep link (`t.me/BotFather?start=`), numbered screenshot steps, 15-second video walkthrough, and a single "Paste your token" input field
4. **Automated provisioning** (60–120s): Real-time 5-step progress tracker the user watches
5. **Success celebration** (10s): Confetti animation + direct `t.me/bot_username` link
6. **First message** (30s): User opens bot in Telegram, sends first message, gets AI reply
7. **Dashboard** (ongoing): Activity stats + progressive feature discovery checklist

**Token validation is instant**: calling `getMe` on the Telegram Bot API immediately confirms whether a token is valid and returns the bot's username, providing real-time feedback as the user pastes.

**SSL and webhooks require a subdomain strategy.** Telegram mandates HTTPS for webhooks on ports 443, 80, 88, or 8443 only. The recommended approach: assign each user `{user_id}.bots.zeny.app` with a wildcard Let's Encrypt certificate (`*.bots.zeny.app`). This eliminates self-signed certificate complexity entirely. After NanoClaw boots, the provisioning system calls `setWebhook` with a `secret_token` for additional security, then verifies via `getWebhookInfo`.

**Pre-warmed server pools** cut perceived provisioning time from minutes to seconds. Keeping 5–10 pre-provisioned Hetzner instances ready means "provisioning" is actually just configuring an already-running server — bringing wait time under 30 seconds.

---

## Billing architecture: Stripe webhooks drive the entire lifecycle

**Stripe is the clear recommendation** for Zeny's billing infrastructure. At $29/month, Stripe charges **$1.14 per transaction** (3.9%) versus Paddle and LemonSqueezy at **$1.95** (6.7%). While Paddle and LemonSqueezy act as Merchant of Record (handling global tax compliance automatically), Stripe's ~2.8% fee savings compound significantly at scale — saving ~$100/month per 100 customers. Stripe Tax can be added at +0.5% when international sales justify it. LemonSqueezy, notably, was **acquired by Stripe in July 2024**, creating roadmap uncertainty.

More importantly, **Stripe's webhook system is purpose-built for provisioning automation**. The critical event flow:

- **`invoice.paid`** → Trigger VPS provisioning (most reliable payment confirmation event — fires for both initial and renewal payments)
- **`invoice.payment_failed`** → Begin dunning sequence (do NOT suspend immediately — Stripe Smart Retries attempt 8 retries over 14 days)
- **`customer.subscription.deleted`** → Suspend server, begin 14-day data retention grace period
- **`customer.subscription.updated`** → Handle plan upgrades/downgrades, resize VPS

The webhook handler must be **asynchronous**: return HTTP 200 immediately, then queue provisioning work via Redis or SQS. VPS creation takes 30–120 seconds — far longer than Stripe's webhook timeout. Idempotency is essential (deduplicate by event ID) since Stripe doesn't guarantee delivery order.

**Recommended dunning timeline**: Days 0–14 with Smart Retries (server stays active), day 14 server suspended if all retries fail, day 28 data permanently deleted. This matches industry best practices and recovers **30–50% of failed payments** that would otherwise churn.

---

## Margin analysis confirms strong unit economics

Zeny's financial model benefits from a structural advantage: **users provide their own LLM API keys**, eliminating the largest variable cost that competing platforms face.

| Revenue tier | Monthly price | VPS cost (Hetzner) | Stripe fee | All-in COGS | Gross margin |
|---|---|---|---|---|---|
| Starter | $29 | ~$4 | $1.14 | ~$7 | **76%** |
| Pro | $49 | ~$8 | $1.72 | ~$12 | **76%** |
| Business | $99 | ~$15 | $3.17 | ~$22 | **78%** |

At 100 customers on a blended $39/month average: **~$2,500/month gross profit** (65% margin after support costs). At 500 customers: **~$12,400/month gross profit**. These margins exceed the typical VPS reselling benchmark of 50–67% because Zeny adds genuine automation value rather than just reselling compute.

**Recommended pricing structure**: three tiers at $29/$49/$99 with annual billing at 20% discount. No free tier — infrastructure products with real server costs can't sustain non-paying users. A 14-day free trial (no credit card) reduces signup friction while filtering for intent.

---

## Technical risks and mitigations

**Hetzner API rate limits and account restrictions** are the highest-impact risk. Hetzner may flag rapid server creation from a single account as suspicious. Mitigation: establish a business relationship with Hetzner's reseller program, request elevated API limits, and implement server pooling to reduce creation frequency.

**Telegram webhook reliability** can fail silently. Mitigation: poll `getWebhookInfo` every 5 minutes per bot, auto-repair broken webhooks, and alert users via email if their bot becomes unresponsive. Keep polling mode as a fallback.

**Cloud-init script failures** leave servers in a broken state with no easy recovery for non-technical users. Mitigation: implement a health check endpoint in NanoClaw that the Zeny platform verifies post-provisioning, with automatic re-provisioning on failure.

**User bot token security** is critical — these tokens grant full control of a user's Telegram bot. Mitigation: encrypt tokens at rest (AES-256), never display full tokens after initial setup, and use Telegram's `secret_token` parameter for webhook verification.

## Conclusion

The Zeny MVP is architecturally simple: a **Node.js web app** that accepts payments via Stripe, provisions Hetzner VPS instances via REST API, and deploys a ~200MB NanoClaw Docker container that connects to Telegram via webhook. The entire provisioning chain is automatable except for one 90-second manual step (BotFather bot creation), which can be guided with in-app tutorials.

The key technical decisions are: **Hetzner over DigitalOcean** (6x cheaper), **direct API calls over Terraform** (simpler for single-server deploys), **grammY over Telegraf** (better TypeScript, used by OpenClaw itself), **SQLite over PostgreSQL** (zero-config, embedded), and **Stripe over Paddle** (lower fees, superior webhook system). NanoClaw's minimal footprint means the cheapest possible VPS tier provides ample resources, maximizing margins.

The market timing is favorable. OpenClaw has 247K GitHub stars and growing, but hosting solutions remain fragmented and developer-focused. The gap between "raw VPS with a 1-click template" and "fully managed zero-config hosting" is exactly where Zeny sits — and no current product fills it for non-technical users.
