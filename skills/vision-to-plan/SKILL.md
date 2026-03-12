---
name: vision-to-plan
description: Convert a product vision, strategy memo, or architecture note into an implementation plan. Use when a user provides a vision document and wants a concrete plan.md with scope, architecture, phases, dependencies, risks, milestones, and task-seeding guidance. Especially use before breaking work into Paperclip tasks.
---

# Vision to Plan

Turn a vision doc into an implementation plan that another agent can execute safely.

## Workflow

1. Read the source vision doc fully.
2. Extract the non-negotiables:
   - product goal
   - target user
   - core workflow
   - constraints
   - pricing/business model if relevant
   - stack/infrastructure decisions already made
3. Separate facts, assumptions, and open questions.
4. Write a plan that is execution-facing, not pitch-facing.
5. Keep the plan opinionated. Make decisions when the source is strong; mark open questions when it is not.
6. Prefer phases and milestones over vague backlog dumps.
7. Make verification first-class: every milestone should say how to prove it is green.
8. Record major decisions in ADR-style form or ADR links when the plan depends on them.

## Output shape

Write `plan.md` with these sections:
- Status / owners / links
- Product intent
- Non-goals
- Constraints and invariants
- Current state
- Proposed architecture
- System components / contracts
- Data model / persistent state
- External services and providers
- Sequencing by milestone
- Verification per milestone
- Open questions
- Risks and mitigations
- Task seeding notes

## Quality rules

- Preserve source decisions unless they are internally inconsistent.
- Call out assumptions explicitly.
- Make non-goals explicit; do not bury them.
- Make open questions explicit; do not let the agent silently invent requirements.
- Include enough technical detail that a coding agent can make local decisions without drifting.
- Be rigid about outcomes, invariants, boundaries, and verification; be flexible about internal implementation details unless they are hard constraints.
- Do not jump straight to tickets here; end with task-seeding notes only.
- Keep it concise and implementation-biased. If the plan grows too large, move detail into linked ADRs or project docs.

## References

- Read `references/plan-template.md` before writing a new plan.
- Read `references/research-notes.md` when you need the rationale behind the structure.

## Deterministic helper

- Use `scripts/render_plan.py <vision-file> <output-file>` to stamp the standard section skeleton before filling it in.