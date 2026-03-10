# FLYWHEEL.md — Agent Flywheel Notes

## Core Loop

Plan
- Use a task system to define work and dependencies.

Coordinate
- Use agent coordination when multiple agents need to share context.

Execute
- Use coding agents/background runs to do the work in project repos.

Remember
- Use durable memory to preserve learnings across sessions and agents.

Scan
- Use quality/security scanning before or alongside commits.

Each cycle should improve the next one.

## Our Mapping

### Mira
- Brain / operator control plane
- Holds memory, infra, decisions, and project-oriented task views

### Candidate Flywheel Components
- Beads Rust (`br`) for graph-based project task management
- CASS (`cass`) for searching session history and prior work
- CASS Memory (`cm`) for procedural memory / learned patterns
- Claude Code for background build execution
- GitHub repos for persistence and inspection

## Current State
- `cass` command exists on the VPS
- `tmux` exists on the VPS
- `claude` exists on the VPS
- `br` / beads_rust is not currently available in PATH
- `cm` / cass-memory is not currently available in PATH
- OpenClaw already provides its own memory/task/filesystem patterns, so we should integrate carefully instead of creating duplicate systems blindly

## Recommended Use

### Tasks
- Start with file-based tasks in `mira`
- Add Beads when we are ready to make tasks graph-native in the actual project repos
- Best fit: `infoclaw` and `adloop` repos more than the brain repo

### Memory
- Keep using Mira's file-based memory as the operator memory
- Add CASS/CM as coding-session memory and procedural memory for project work
- Best fit: project repos and coding workflows, not replacing all of Mira's business memory

## Principle

Do not replace working systems just because a new system exists.
Use the flywheel where it compounds:
- project execution
- cross-agent learning
- task dependency management
- session search

Keep Mira's business brain simple, readable, and git-backed.
