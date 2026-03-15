# TOOLS.md — Environment & Tools

## Machine

- OS: Ubuntu 25.10
- Running in: VPS
- Provider: Contabo VPS
- Runtime shape: Mira control-plane on OpenClaw; background coding via Claude Code; product repos separate from brain repo

## Available Tools

- File system: read/write workspace files
- Shell: execute commands (use with caution)
- Web browser: research, scraping (if sandbox enabled)
- Message sending: via OpenClaw channels

## Tool Usage Notes

- Always use trash instead of rm for deletions
- For web scraping: respect rate limits, don't hammer sites
- For file operations: always work in workspace directory
- For shell commands: never run destructive commands without asking

## Fast Defaults

Prefer these faster/more reliable defaults:
- `rg` over `grep` for code/text search
- `fd` (or `fdfind`) over `find` for file discovery when available
- `sg` (ast-grep) over regex replacement for structural code edits
- `jq` for JSON inspection instead of raw grepping JSON
- `br ready --json` / `br list --json` instead of hand-parsing `.beads/`
- `bv --robot-*` instead of reading Beads graph files manually
- `cass --json` / `cm context --json` instead of browsing old sessions by hand
- `gws` for Google Workspace automation when structured access is needed

## OpenClaw Operating Defaults

- Research what can be researched before asking the human
- Prefer direct tool usage over describing future actions
- When exact project/task state exists, inspect it directly and report numbers
- For browser work on this VPS: OpenClaw host browser is now usable once launched from its expected system path; prefer browser tooling only when CLI/API is insufficient
- For coding projects: local project truth first (`vision.md`, `plan.md`, `AGENTS.md`, task system), shared skills second
- Use separate project repos for product work; keep `mira` for brain/meta/optimization/shared skills

## Channels

- Primary: Telegram (DM with human)

## Skills Installed

- 1password
- clawhub
- coding-agent
- gemini
- gh-issues
- github
- gog
- healthcheck
- nano-banana-pro
- nano-pdf
- notion
- openai-image-gen
- openai-whisper-api
- sag
- session-logs
- skill-creator
- tmux
- video-frames
- weather
- xurl

## API Keys & Services

(DO NOT store actual keys here. Just note which services are configured.)
- GitHub — configured; `gh` auth works
- Supabase — configured; CLI installed
- Telegram — configured in OpenClaw
- 1Password — CLI installed; vault `Mira`; service account works when env is loaded
- Vercel — CLI installed
- Playwright — available via `npx`
- Sentry — CLI installed
- Meta Ads — intended now
- Stripe — intended now
- Notion — intended now
- Cloudflare — intended now
- X — intended now
- Agentmail (`mira.kaz@agentmail.to`) — intended now; account exists
- PostHog — intended now
- Google Analytics — intended now
- Gmail / Calendar / Drive / Google Ads — later
- Todoist / banking / accounting — not for now

## Infrastructure Notes

- Brain repo: `mira` (private, pushed)
- Product repos: `infoclaw`, `adloop`
- OpenClaw gateway is loopback-bound
- Current gaps: plaintext secrets still need migration, external visibility/dashboard not built yet, config hardening still in progress
- Desired pattern: 1Password-backed secrets, background coding isolation, runtime-generated observability, reuse Mira infra patterns inside Infoclaw where possible
