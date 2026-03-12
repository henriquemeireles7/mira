# AGENTS.md — Zeny

## Mission
Build Zeny as a zero-config hosted Telegram AI agent product for non-technical users, with strong operational simplicity, fast provisioning, and clean unit economics.

## Read before doing work
Before any task in this project:
1. Read `plan.md`
2. Read this `AGENTS.md`
3. Read `vision.md` when the task affects product scope, architecture, pricing, or provider choices

## Source of truth files
- `plan.md` — implementation plan and execution order
- `vision.md` — product and architecture intent from Henry
- `AGENTS.md` — repo execution rules for all Zeny agents

## Execution rules
- Read `plan.md` before every task, not just once per session
- Treat `plan.md` as the default architecture boundary unless the task explicitly changes the plan
- If you discover a necessary design change, update `plan.md` in the same task or clearly flag the needed change
- Keep decisions explicit; do not invent major architecture silently
- When durable project state changes, update the relevant docs in the same turn

## Coding rules
- Prefer a small, composable codebase over framework sprawl
- Keep provider integration boundaries narrow and testable
- Optimize for reliability, idempotency, and operational clarity over cleverness
- Preserve existing style and stack choices once established
- Add tests for critical provisioning, webhook, and lifecycle logic
- Avoid hidden coupling between billing, provisioning, and runtime components

## Task execution rule
Every task for this project should include:
- why the task matters now
- which files to read first
- the concrete deliverable
- acceptance criteria
- the next likely handoff

Every coding agent working on Zeny must reread `plan.md` before starting the task.

## Safety / approvals
Always ask before:
- spending money on infrastructure beyond approved test usage
- changing pricing publicly
- exposing production credentials
- sending customer-facing messages or publishing public onboarding copy
- deleting live customer data

## Definition of done
A task is done when:
- the requested artifact exists
- relevant docs are updated
- acceptance criteria are satisfied
- risks or blockers are reported clearly
- the next logical step is identified

## Reporting rule
Report briefly:
- what changed
- what files changed
- what is next
- blockers or assumptions
