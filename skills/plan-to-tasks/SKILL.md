---
name: plan-to-tasks
description: Convert a project plan.md into high-context execution tasks for AI agents or humans. Use when a plan is already written and the next step is creating a small number of concrete tasks with enough context, constraints, references, and acceptance criteria for Paperclip or similar issue systems.
---

# Plan to Tasks

Turn a plan into execution-ready tasks.

## Workflow

1. Read `plan.md` first.
2. Read `AGENTS.md` for the project if it exists.
3. Extract the first milestone only.
4. Create the minimum useful next tasks, not the whole universe.
5. Make each task independently understandable.
6. Prefer 3-7 tasks at a time unless the user asks for a full backlog.

## Task rules

Each task must include:
- objective
- why it matters now
- exact files/systems to read first
- constraints / non-goals
- concrete output
- acceptance criteria
- handoff note (what the next task depends on)

## Context rule

Assume the assignee may only have the task text plus repo files. Put the critical context inside the task.
Reference `plan.md` and project `AGENTS.md` explicitly in every task.

## References

- Read `references/task-template.md` before drafting tasks.
- Read `references/research-notes.md` for the design rationale.

## Deterministic helper

- Use `scripts/render_task_template.py` to stamp a standard task body template when needed.