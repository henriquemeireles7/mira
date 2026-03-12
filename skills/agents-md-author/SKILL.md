---
name: agents-md-author
description: Create a project-specific AGENTS.md for coding agents. Use when a new project/repo needs its own execution rules, mandatory context files, stack constraints, safety boundaries, and completion/reporting standards before background agents work on it.
---

# AGENTS.md Author

Write a project-local AGENTS.md that helps coding agents execute well.

## Workflow

1. Read the project vision and plan first.
2. Infer the project's stack, risks, and operating cadence.
3. Write commands first, then boundaries, then repo map, then workflow.
4. Prefer imperative instructions and short sections, but keep dense operational detail when it prevents mistakes.
5. Optimize for preventing drift, unsafe edits, context loss, and unverified changes.
6. Use an always / ask first / never pattern for high-risk actions.

## Required sections

- Project overview / mission
- Always read first
- Setup commands
- Verification commands
- Source of truth files / repo map
- Boundaries (always / ask first / never)
- Execution rules
- Coding rules
- Task execution rule
- Safety / approvals
- Definition of done
- Reporting rule

## Project context rule

Every project AGENTS.md must tell the agent to read `plan.md` before doing any task.
If the project has a vision doc, tell the agent to consult it when a task touches product or architecture choices.
If the repo is a monorepo or has subprojects, prefer layered AGENTS files with the closest file winning.

## References

- Read `references/agents-template.md` before drafting.
- Read `references/agent-flywheel-template.md` when the project should follow an Agent Flywheel-style orchestration pattern with Paperclip as the high-level board.
- Read `references/research-notes.md` for rationale.
