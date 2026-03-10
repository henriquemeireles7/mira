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
