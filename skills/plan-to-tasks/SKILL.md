---
name: plan-to-tasks
description: Convert a project plan.md into high-context execution tasks for AI agents or humans. Use when a plan is already written and the next step is creating a small number of concrete tasks with enough context, constraints, references, and acceptance criteria for Paperclip or similar issue systems.
---

# Plan to Tasks

Turn a plan into execution-ready tasks.

## Workflow

1. Read `plan.md` first.
2. Read `AGENTS.md` for the project if it exists.
3. Read `vision.md` when product intent matters for task framing.
4. Extract the first milestone only unless the user asks for a broader backlog.
5. Create the minimum useful next tasks, not the whole universe.
6. Make each task independently understandable.
7. Treat this as a compilation step: convert milestone verification points into small, dependency-aware tasks.
8. If the project is already in build mode, emit coding/build tasks, not planning/decision tasks.
9. Do not create "decide", "explore", or "normalize" tasks unless the user explicitly asks for planning/research work or the project is genuinely blocked on an unresolved decision.
10. Prefer 3-7 tasks at a time unless the user asks for a full backlog.

## Task rules

Each task must include:
- title with verb + object + boundary
- objective / task intent
- why it matters now
- exact files/systems to read first
- plan anchor or milestone reference
- likely files to change
- dependencies / blocked-by state when relevant
- constraints / non-goals
- concrete output
- acceptance criteria
- verification commands / green definition
- handoff note (what the next task depends on)

## Context rule

Assume the assignee may only have the task text plus repo files. Put the critical context inside the task.
Reference `plan.md` and project `AGENTS.md` explicitly in every task, and reference `vision.md` when product intent matters.
Use stable plan section anchors or milestone names instead of fragile line references.
Put only time-sensitive, non-obvious, or verification-critical context in the task body; keep durable truth in repo files.

## References

- Read `references/task-template.md` before drafting tasks.
- Read `references/research-notes.md` for the design rationale.

## Deterministic helper

- Use `scripts/render_task_template.py` to stamp a standard task body template when needed.