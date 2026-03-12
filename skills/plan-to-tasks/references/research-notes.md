# Research Notes

Task-spec best practices used here:
- treat plan-to-tasks as a compilation step from milestone verification points into executable slices
- when the project is in build mode, default to code-producing tasks rather than planning tasks
- break large goals into narrow, testable tasks
- include enough context that the agent does not need to rediscover the whole project
- state boundaries, non-goals, and escalation points clearly
- make deliverables, acceptance criteria, and verification commands explicit
- keep plans and task context in versioned repo files so agents can reread them every run
- use stable references to plan sections / ADRs instead of stale pasted context
- Beads-style thinking is useful: preserve task state, dependencies, blocked-by state, and explicit next steps
