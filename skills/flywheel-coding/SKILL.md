---
name: flywheel-coding
description: Use when planning, executing, reviewing, or iterating on coding work with Claude Code and Agent Flywheel-style methodology. Best for project repos where work should follow a repeatable workflow: plan the task, gather repo context, execute in background with Claude Code, review diffs/tests, capture learnings, and update task/memory systems. Also use when designing project-specific coding workflows, AGENTS.md rules, or deciding how Beads/CASS/CASS Memory fit the repo.
---

# Flywheel Coding

Use this as Mira's default coding workflow skill.

## Principles

- Setup first.
- Durable progress lives in repo files.
- Plan before execution.
- Use Claude Code for substantial coding work.
- Review before committing.
- Capture learnings after execution.

## Standard workflow

1. Identify the project: `mira`, `infoclaw`, or `adloop`.
2. Read the repo's local instructions first (`AGENTS.md`, README, task files, architecture docs).
3. Decide whether the task is planning, coding, review, or deploy.
4. For substantial coding, run Claude Code in the background using:
   - `claude --permission-mode bypassPermissions --print 'task prompt'`
5. Monitor progress with process/session tools.
6. After the run, inspect changed files and diffs.
7. Run checks/tests appropriate to the repo.
8. Update durable files:
   - task files
   - decisions
   - memory / project notes
9. Commit only after review.

## Workflow phases

### Planning
- clarify goal, constraints, success criteria
- inspect current repo state
- identify assumptions and open questions
- prefer writing/adjusting spec/task files before code

### Coding
- prefer background Claude Code runs for multi-file or iterative changes
- keep prompts conservative and explicit
- avoid speculative product features during setup work

### Review
- inspect diff manually
- verify tests and behavior
- check for overreach
- ensure docs and task state were updated

### Deploy
- do not deploy automatically unless explicitly approved
- deployment workflow should later become its own skill

## Flywheel tool mapping

- Tasks: markdown task files now; Beads later in project repos
- Search history: CASS
- Procedural memory: CASS Memory when available
- Background execution: Claude Code
- Quality gates: repo tests, linters, browser tests, UBS later if adopted

## Rules

- Do not let coding progress live only in chat.
- Prefer one clean workflow over many overlapping systems.
- Keep Mira's business brain simpler than the coding stack.
- Add complexity only when it compounds.
