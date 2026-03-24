---
name: br
description: Use when discussing tasks, issues, priorities, "what should I work on", "create a task", or any beads_rust task management.
---

# /br - Beads Rust Task Management

## When to use
Invoke with /br or when discussing tasks, issues, priorities, "what should I work on", "create a task"

## Commands
- `br ready` - Show unblocked tasks sorted by priority
- `br create "<title>" --type <feature|bug|task> --priority <0-4>` - Create task (P0=critical, P4=backlog)
- `br update <id> --status in_progress` - Claim work
- `br close <id> --reason "<what was done>"` - Complete task
- `br sync --flush-only` then `git add .beads/ && git commit -m "beads: update"` - Sync for git

## Workflow
1. Start of session: run `br ready` to see priorities
2. Before working: claim with `br update <id> --status in_progress`
3. After completing: close and sync
