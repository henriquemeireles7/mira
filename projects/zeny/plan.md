# PLAN.md

## Goal
Build the first version of Zeny: a zero-config hosted Telegram AI agent product that lets a non-technical user go from payment plus bot token to a working hosted bot in minutes, with strong margins and minimal operational complexity.

## Product scope
- Hosted Telegram AI agent setup for non-technical users
- One primary onboarding flow centered on one required user input: Telegram bot token
- Automated provisioning after payment using Stripe webhook -> Hetzner server creation -> cloud-init -> NanoClaw deployment -> Telegram webhook setup
- Simple customer dashboard for provisioning state, bot status, and basic account management
- Minimal NanoClaw runtime focused on Telegram, one LLM provider at a time, SQLite persistence, and a small plugin surface
- Pricing and infrastructure model optimized around user-supplied LLM API keys

## Non-goals
- Full OpenClaw parity
- Multi-channel agent support in v1
- Complex multi-agent workflows inside the hosted bot
- Heavy enterprise controls, team collaboration, or advanced observability dashboards in v1
- Automated Telegram bot creation via BotFather
- Full global provider abstraction in v1; Hetzner should be first-class, DigitalOcean can be deferred behind a clean interface

## Users and primary jobs
- Primary user: non-technical creator, operator, or business owner who wants a Telegram AI bot without VPS/devops setup
- Primary job: pay, paste bot token, and get a working hosted bot quickly
- Secondary job: monitor whether the bot is alive, provisioned, and reachable
- Internal operator job: provision, suspend, repair, and delete customer bots safely and cheaply

## Success criteria
- A new paid user can reach a working Telegram bot in under 5 minutes in the normal case
- Provisioning is asynchronous, idempotent, and recoverable
- First version can host a single-bot-per-customer deployment with acceptable support load
- Core unit economics remain viable at the proposed pricing bands
- The codebase stays intentionally small and operationally simple

## Architecture decisions
- Default infrastructure provider: Hetzner Cloud
- Provisioning trigger: Stripe webhooks, with `invoice.paid` as the core activation event
- Provisioning model: direct provider API calls, not Terraform/Pulumi
- Runtime packaging: Docker image for NanoClaw
- Bot runtime stack: TypeScript, grammY, one LLM SDK, SQLite, dotenv
- Webhook model: HTTPS subdomain per bot under a managed wildcard domain
- Security model: encrypted bot tokens at rest, webhook secret token, no raw token redisplay after setup
- Cost model: user brings LLM key; Zeny bills for hosting and management

## System components
- Marketing / signup app
  - handles auth, checkout, onboarding, dashboard
- Billing service
  - receives Stripe webhook events, validates, deduplicates, and queues provisioning work
- Provisioning orchestrator
  - creates/suspends/deletes servers, renders cloud-init, tracks lifecycle state
- Runtime image registry + NanoClaw image
  - stores and ships the minimal bot container
- Bot control plane data store
  - tracks customers, subscriptions, servers, bot tokens metadata, provisioning runs, health state
- DNS / TLS layer
  - manages `*.bots.zeny.app` routing and certificate handling
- NanoClaw runtime
  - Telegram webhook server, LLM calls, SQLite memory, plugin loading, health endpoint
- Health / repair worker
  - checks webhook status and runtime health, attempts remediation

## Data model / persistent state
- users
- subscriptions / billing status
- projects or bot instances per customer
- provider server records (server id, region, IP, lifecycle state)
- bot connection records (bot username, token ciphertext, webhook url, webhook status)
- provisioning runs and events
- health checks and remediation attempts
- plan / pricing configuration
- runtime version / deployed image tag

## External services and providers
- Stripe for checkout, subscriptions, webhooks, dunning
- Hetzner Cloud for default VPS provisioning
- Telegram Bot API for token validation, webhook configuration, bot metadata
- Container registry for NanoClaw image distribution
- DNS / TLS provider for wildcard domain and certificates
- LLM provider APIs used by end users inside their deployed bots

## Security / reliability requirements
- Encrypt Telegram bot tokens at rest
- Never expose full tokens after onboarding
- Verify Stripe signatures and deduplicate webhook events
- Use idempotent provisioning operations
- Use Telegram `secret_token` on webhooks
- Require health checks after provisioning and support automatic reprovisioning when bootstrap fails
- Support suspension and delayed deletion for failed payments / churn
- Keep audit-friendly provisioning logs per customer instance
- Keep provider abstraction narrow enough to swap or add DigitalOcean later

## Delivery phases
### Phase 0 — Product and control-plane foundation
- confirm scope, providers, pricing assumptions, and repo boundaries
- define the minimal data model and service boundaries
- create the Zeny repo and project-local operating docs

### Phase 1 — Provisioning pipeline MVP
- build Stripe webhook intake, event validation, and async job execution
- build Hetzner server creation flow with generated cloud-init
- build NanoClaw container contract and health endpoint
- prove end-to-end provisioning from paid event to reachable runtime

### Phase 2 — Telegram onboarding + customer dashboard MVP
- validate bot token with `getMe`
- capture onboarding state in the app
- set webhook after runtime is healthy
- show provisioning progress and final success state in dashboard

### Phase 3 — Reliability + operations MVP
- add health checks, webhook verification, and automatic repair paths
- add suspension / deletion lifecycle for billing failures and churn
- add basic internal operator visibility for support

## Milestone checklist
- [ ] Zeny project repo and local workspace are set up cleanly
- [ ] Zeny implementation plan is approved
- [ ] Project-local AGENTS.md exists and is usable by coding agents
- [ ] First three Paperclip tasks are created with full context
- [ ] Provisioning architecture and data model are documented in code-facing form
- [ ] Hetzner provisioning flow is implemented behind a service boundary
- [ ] NanoClaw runtime contract is defined and testable
- [ ] Stripe -> provision -> runtime health path works in a controlled test
- [ ] Telegram token validation and webhook setup work in onboarding

## Risks and open questions
### Risks
- Hetzner account/rate limits may become a scaling bottleneck
- Cloud-init failures can create broken customer instances if health verification is weak
- Telegram webhook failures can degrade trust if not auto-detected
- Provider/API assumptions in the vision may shift once implementation begins
- The wildcard domain / TLS path needs concrete operational design before shipping

### Open questions
- Exact DNS/TLS provider choice for wildcard subdomains if not handled in the first coding slice
- Final retention window and operator UX for suspended/deleted instances after billing failure
- Exact container registry setup if not already available at implementation time

## Build-time defaults
- Web stack: dedicated Next.js 16 app in `apps/web`
- Secrets in v1: encrypt sensitive values at rest in the control-plane data store; do not expose raw tokens after onboarding
- Provider abstraction: keep it narrow and code to a Hetzner-first interface; defer broader abstraction until needed
- Pre-warmed servers: defer from the first implementation slice unless provisioning latency proves unacceptable
- Secondary providers: do not implement DigitalOcean in the first coding slice

## Task seeding notes
Seed the first implementation tasks around:
1. Bootstrap the Zeny web app/workspace and core project structure
2. Implement the control-plane data model and persistence layer
3. Implement Stripe webhook intake with signature verification and queued provisioning trigger
4. Implement Hetzner provisioning service plus cloud-init renderer
5. Implement NanoClaw runtime contract, Telegram token validation, and health verification primitives
