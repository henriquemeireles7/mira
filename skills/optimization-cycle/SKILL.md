---
name: optimization-cycle
description: Use when the workspace has accumulated conversation-derived files, extraction notes, planning docs, or optimization scratch files that need to be compacted into the core operating files. Run this skill to reduce context bloat, preserve durable knowledge, migrate useful information into core files, and archive processed files into dated optimization folders. Also use as a periodic maintenance/heartbeat workflow for keeping the brain compact and high-signal.
---

# Optimization Cycle

Use this when the workspace is becoming context-heavy.

## Goal

Compound knowledge without letting the root workspace become a context dump.

## Core principle

Raw notes are temporary.
Core files are the durable operating system.

## Core files

Treat these as the canonical operating files:
- `AGENTS.md`
- `SOUL.md`
- `USER.md`
- `MEMORY.md`
- `TOOLS.md`
- `HEARTBEAT.md`

Secondary core/support files:
- `TASKS.md`
- `INFRA.md`
- `OPERATOR_MODEL.md`
- project `AGENTS.md`

## Workflow

1. Read root files that are not core files and read files under `optimization/`.
2. Extract only durable, reusable, high-signal information.
3. Decide where each piece belongs:
   - identity/personality -> `SOUL.md`
   - human/founder profile -> `USER.md`
   - durable business memory -> `MEMORY.md`
   - operating procedure -> `AGENTS.md`
   - tools/stack/auth inventory -> `TOOLS.md`
   - proactive routine rules -> `HEARTBEAT.md`
   - active execution items -> `TASKS.md`
   - infra/system details -> `INFRA.md`
4. Remove duplication. Prefer one clear source of truth.
5. Rewrite for compact machine-readable style. Less is more.
6. If uncertain, summarize proposed changes and ask concise questions with options.
7. After approval, reduce file count/size by archiving processed files.
8. Move processed files into a dated archive folder like `optimization/2026_03_10_OPTIMIZATION_1/`.

## Rules

- Optimize for machine interpretation, not literary prose.
- Keep examples only when they materially improve future execution.
- Prefer short bullets over long paragraphs.
- Preserve backups by archiving; do not delete important files.
- Do not move core files into archives.

## Trigger conditions

Run when:
- root workspace accumulates too many non-core files
- extraction files were added
- memory/task/decision drift appears
- context bloat is becoming a risk
- daily/heartbeat maintenance calls for compaction

## Output

A successful optimization cycle should produce:
- tighter core files
- fewer loose root files
- archived processed notes
- a short summary of what changed
- a short list of any remaining questions
