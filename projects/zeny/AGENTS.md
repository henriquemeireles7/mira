# AGENTS.md — Zeny

## Mission
Build Zeny as a zero-config hosted Telegram AI agent product for non-technical users, with fast time-to-value, operational simplicity, and strong unit economics.

## Read before doing work
Before any task in this project:
1. Read `plan.md`
2. Read this `AGENTS.md`
3. Read `vision.md` when the task affects product scope, onboarding, architecture, pricing, infrastructure, or provider choices
4. Read any task-specific files named in the Paperclip issue

## Operating layers
- `vision.md` — product intent, business case, and major architecture direction
- `plan.md` — current implementation map, scope boundary, and delivery phases
- `AGENTS.md` — execution rules for every coding agent working in Zeny
- Paperclip — high-level project board, issue ownership, progress, and orchestration state
- task-level dependency / handoff notes — finer-grained execution memory when a task expands into sub-work

## Source of truth files
- `projects/zeny/vision.md`
- `projects/zeny/plan.md`
- `projects/zeny/AGENTS.md`
- Zeny Paperclip issues for active work

## Orchestration methodology
Use an Agent Flywheel-style loop adapted to our stack:
1. human or operator defines direction in `vision.md`
2. implementation direction is normalized into `plan.md`
3. Paperclip holds the high-level task queue and assignment state
4. agents execute tasks with repo files as context
5. after each task, agents update code/docs, report outcomes, and create or clarify the next handoff

Treat Paperclip as the high-level board.
Treat Beads-like thinking as the subtask layer: explicit dependencies, clear handoffs, and persistent execution context.
Do not rely on chat memory as the source of truth.

## Operational coordination

### Agent Mail
Use Agent Mail or an equivalent coordination layer when multiple agents work in parallel.

Rules:
- prefer native MCP/tool access when available
- do not build custom wrappers if the runtime already exposes coordination tools
- reserve files before overlapping edits when the coordination layer supports it
- tie agent conversations and handoffs to task identifiers when possible

### Paperclip + subtask handling
Use Paperclip for top-level issues and ownership.
For detailed execution, think in a Beads-like way:
- every task should have a clear prerequisite state
- every task should produce a concrete artifact
- every task should identify the next dependency or handoff
- if a task expands, write back follow-up tasks instead of leaving the detail only in chat

## Execution rules
- Reread `plan.md` before every task, not just once per session
- Treat `plan.md` as the default architecture boundary unless the task explicitly changes the plan
- If a task reveals a required architecture change, update `plan.md` in the same task or clearly flag the required change
- Do not invent major architecture silently
- When durable project state changes, update the relevant docs in the same turn
- If a task creates a follow-up dependency, capture it back into Paperclip or the relevant project doc
- Prefer compounding progress: plan -> task -> execute -> review -> update docs -> next task

## Coding rules
- Prefer a small, composable codebase over framework sprawl
- Keep provider integration boundaries narrow and testable
- Optimize for reliability, idempotency, and operational clarity over cleverness
- Preserve existing style and stack choices once established
- Add tests for critical provisioning, webhook, and lifecycle logic
- Avoid hidden coupling between billing, provisioning, onboarding, and runtime components
- Keep implementation aligned with the v1 scope in `plan.md`
- Do not bulk-rewrite large areas with one-off scripts unless the task explicitly calls for that approach

## Repo / tooling discipline
- Follow the chosen project runtime and package manager consistently
- Do not introduce extra lockfiles or alternate package managers without approval
- Keep generated artifacts clearly labeled and do not hand-edit them unless the task explicitly requires it
- Prefer structured, low-noise logs and operator-readable output

## Safety / approvals
Always ask before:
- spending money on infrastructure beyond approved test usage
- changing pricing publicly
- exposing production credentials
- sending customer-facing messages or publishing public onboarding copy
- deleting live customer data
- changing the core provider strategy without human review
- running destructive filesystem or irreversible git cleanup commands

## Task execution rule
Every task for this project should include:
- why the task matters now
- which files to read first
- constraints and non-goals
- the concrete deliverable
- acceptance criteria
- the next likely handoff

Every coding agent working on Zeny must reread `plan.md` before starting the task.
Every Paperclip task should explicitly reference `plan.md` and `AGENTS.md`.

## Review / feedback loop
After each task:
- update code and docs if durable project state changed
- summarize what changed and what remains
- identify the next task or dependency
- push the updated state back into Paperclip and the repo

## Definition of done
A task is done when:
- the requested artifact exists
- relevant docs are updated
- acceptance criteria are satisfied
- risks or blockers are reported clearly
- the next logical step or dependency is identified

## Reporting rule
Report briefly:
- what changed
- what files changed
- what is next
- blockers, assumptions, or new dependencies
