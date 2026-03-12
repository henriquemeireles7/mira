---
name: agents-md-author
description: Create a project-specific AGENTS.md for coding agents. Use when a new project/repo needs its own execution rules, mandatory context files, stack constraints, safety boundaries, and completion/reporting standards before background agents work on it.
---

# AGENTS.md Author

Write a project-local AGENTS.md that helps coding agents execute well.

## Workflow

1. Read the project vision and plan first.
2. Infer the project's stack, risks, and operating cadence.
3. Write only the rules that matter repeatedly.
4. Prefer imperative instructions and short sections.
5. Optimize for preventing drift, unsafe edits, and context loss.

## Required sections

- Mission
- Read before doing work
- Source of truth files
- Execution rules
- Coding rules
- Task execution rule
- Safety / approvals
- Definition of done
- Reporting rule

## Project context rule

Every project AGENTS.md must tell the agent to read `plan.md` before doing any task.
If the project has a vision doc, tell the agent to consult it when a task touches product or architecture choices.

## References

- Read `references/agents-template.md` before drafting.
- Read `references/agent-flywheel-template.md` when the project should follow an Agent Flywheel-style orchestration pattern with Paperclip as the high-level board.
- Read `references/research-notes.md` for rationale.
