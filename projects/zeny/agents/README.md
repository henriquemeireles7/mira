# Zeny Worker Context

## Purpose
This folder defines the role-specific execution context for Claude workers used by Paperclip inside the Zeny project.

## Role files
- `pm.md` — planning / ADRs / task specs / acceptance criteria
- `dev.md` — implementation / code / tests
- `qa.md` — review / verification / bug fixing
- `devops.md` — deployment / infra / runtime operations

## Truth hierarchy for every worker
Workers must treat these as the context stack, in this order:
1. assigned Paperclip issue
2. role file in this directory
3. `projects/zeny/AGENTS.md`
4. `projects/zeny/plan.md`
5. `projects/zeny/vision.md` when product intent matters

## What Paperclip Claude workers actually get
Paperclip `claude_local` workers do NOT inherit Mira/OpenClaw tools automatically.
They get:
- working directory
- injected role instruction file
- prompt template
- Paperclip API env vars
- Claude Code native tools
- whatever MCP servers and CLI tools are installed/configured for Claude on the host

## What is currently available on this host
CLI tools on PATH:
- claude
- codex
- gemini
- cass
- cm
- bv
- br
- ubs
- rg
- sg
- vercel
- bun
- op
- git
- node

Claude MCP config currently includes:
- Agent Mail MCP via `~/.claude/settings.json`

## Best-practice operating model
- Mira orchestrates at the project/portfolio level
- PM writes planning artifacts
- Dev builds features
- QA verifies and fixes
- DevOps handles deploy/runtime/infra
- keep context in repo files, not chat
- keep tasks small, verifiable, and role-specific
- do not expect role workers to act like full orchestrators

## Known current limitation
Paperclip runs still report `PAPERCLIP_WORKSPACE_SOURCE=agent_home` even when the effective cwd is the Zeny project root. In practice the worker still ran in the right cwd and started meaningful work, but this Paperclip workspace-resolution behavior should be monitored.
