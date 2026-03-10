# INFRA.md — Mira / Infoclaw Infrastructure

## Purpose

This file is the source of truth for the infrastructure we are using to run Mira today.
It is also the reference model for the infrastructure we may later productize inside Infoclaw.

## Current Infrastructure Layers

### 1) Operator Brain
- Repo: `mira`
- Purpose: Mira's brain, operating system, memory, tasks, decisions, and infrastructure notes
- Status: active and pushed to GitHub

### 2) Product Code
- Repo: `infoclaw`
- Purpose: main business/product codebase
- Status: exists on GitHub

### 3) Specialized Product
- Repo: `adloop`
- Purpose: specialist agent/product for Facebook ads workflows
- Status: exists on GitHub

## Current Runtime

- Host type: VPS
- OS: Ubuntu 25.10
- OpenClaw: installed and running
- Main channel: Telegram DM
- Claude Code CLI: installed
- tmux: installed
- 1Password CLI (`op`): installed
- GitHub auth (`gh`): working

## Security Posture — Current

### Good
- Workspace is versioned in git and backed up to private GitHub repo `mira`
- OpenClaw gateway is loopback-bound
- Firewall/root hardening has been partially applied manually by Henry
- Background coding can be delegated to Claude Code instead of mixing code generation into main chat

### Gaps
- Some OpenClaw secrets are still stored in plaintext in local config
- 1Password auth is not yet available in Mira's runtime environment
- No external operator dashboard/audit trail yet
- OpenClaw config still needs hardening cleanup
- Host/container isolation strategy is not fully defined

## Target Infrastructure Pattern

### Control Plane
- Mira runs as the operator/control-plane instance
- Holds business context, decisions, tasks, and orchestration logic

### Build Plane
- Background coding runs happen via Claude Code
- Prefer isolated project directories and later containers/sandboxes for risky execution

### Product Plane
- Infoclaw product infrastructure should reuse the same primitives:
  - secrets management
  - logging/audit trail
  - monitoring
  - usage controls
  - isolated environments
  - mission control / dashboard

## Secret Management Standard

### Desired State
- Secrets stored in 1Password vault `Mira`
- Service account scoped only to that vault
- Runtime loads secrets from a dedicated env file such as `mira.env`
- Secrets never stored in git, chat, MEMORY.md, or TASKS.md

### Migration Targets
- Telegram bot token
- OpenClaw gateway token
- skill API keys currently embedded in config
- future GitHub/Supabase/Stripe/etc service tokens

## Observability / Audit Trail

### Current
- Chat reports
- Workspace files
- Git history

### Desired
- Runtime-generated logs/events, not token-expensive narrative logging
- Local dashboard accessible from Henry's machine first
- Later online mission-control style dashboard

## Project Operating Rule

Every meaningful action should belong to a project:
- `mira`
- `infoclaw`
- `adloop`

That means work should update one or more of:
- project code/files
- project tasks
- project decisions
- project infrastructure notes

## Recommended Next Infra Steps

1. Make 1Password auth available to Mira runtime via `mira.env`
2. Migrate secrets out of OpenClaw config
3. Rotate migrated secrets
4. Clean OpenClaw config and permissions
5. Formalize background Claude Code workflow per repo
6. Add external visibility/dashboard path
7. Document installed CLIs and auth state in TOOLS.md
