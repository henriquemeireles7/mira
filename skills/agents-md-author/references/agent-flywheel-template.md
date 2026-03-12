# Agent Flywheel + Paperclip AGENTS Template

Use this as a reusable abstraction for project-local `AGENTS.md` files.
It borrows the strong parts of Agent Flywheel orchestration without tying us to any one branded implementation.

## Core operating model

- Use **Paperclip** as the high-level system of record for projects, issues, ownership, and status.
- Treat **repo files** as the execution context layer.
- Treat **subtasks / dependency chains** in a Beads-like way: each task should have explicit prerequisites, concrete outputs, and the next handoff.
- Use **background coding agents** for implementation work, but force them to reread project context before every task.
- Prefer a compounding loop: plan -> task -> execute -> review -> update docs -> next task.

## Recommended sections

## Mission
State the business/engineering purpose of the project in one paragraph.

## Read before doing work
Mandatory read order:
1. `plan.md`
2. `AGENTS.md`
3. `vision.md` when product, architecture, or tradeoff decisions are involved
4. any task-specific files named in the issue

## Operating layers
- `vision.md` = why this project exists and the intended product/strategy
- `plan.md` = current implementation map and architecture boundary
- `AGENTS.md` = execution rules for agents in this repo
- Paperclip issues = active work queue and ownership
- optional subtask/dependency notes = finer-grained execution memory

## Orchestration rules
- Use Paperclip for top-level task state and assignment.
- Do not rely on chat memory for active project state.
- Before starting a task, reread the relevant project files.
- If a task implies a new dependency or follow-up, write it back into the system.
- If architecture changes, update `plan.md` in the same task.

## Task execution rule
Every task should include:
- why it matters now
- what to read first
- constraints / non-goals
- deliverable
- acceptance criteria
- next handoff

## Coding rules
- keep changes minimal, coherent, and testable
- avoid hidden cross-module coupling
- preserve provider/service boundaries
- add tests around critical business or infrastructure paths

## Review / feedback loop
After each task:
- update code/docs
- summarize what changed
- identify follow-up work
- push state back into Paperclip / repo docs

## Safety / approvals
State what needs human approval: money, production secrets, destructive actions, public messaging, major scope changes.

## Definition of done
A task is done when:
- requested artifact exists
- docs are updated if durable state changed
- acceptance criteria are met
- next dependency / next step is clear

## Why this abstraction works
It keeps the useful Agent Flywheel ideas:
- explicit orchestration
- persistent task state
- structured handoffs
- compounding execution loops

But it maps them onto our stack:
- Paperclip for the high-level board
- repo context files for durable project memory
- optional Beads-like subtask thinking for detailed execution
