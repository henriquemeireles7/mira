# AGENTS Template

## Mission
One paragraph on what this repo is for.

## Read before doing work
- `plan.md`
- `AGENTS.md`
- `vision.md` when product or architecture tradeoffs are involved

## Source of truth files
List the core docs for this repo and the task system used.

## Operating layers
- `vision.md` for intent
- `plan.md` for implementation map
- `AGENTS.md` for execution rules
- Paperclip for high-level issues / assignments
- optional subtask/dependency notes for finer-grained execution memory

## Execution rules
- read the plan before each task
- do not invent architecture outside the plan without noting it
- update docs when changing durable project state
- use Paperclip as the high-level system of record for active work
- ensure every task has an explicit next handoff

## Coding rules
- keep changes minimal and coherent
- preserve existing style
- add tests when the task warrants it

## Task execution rule
Every task should restate the read-first files and acceptance criteria.

## Safety / approvals
List what requires human review.

## Definition of done
State code/docs/tests/reporting expectations.

## Reporting rule
Short summary: what changed, what is next, blockers.