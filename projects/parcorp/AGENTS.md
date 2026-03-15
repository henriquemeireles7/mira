# AGENTS.md — Parcorp

## Mission
Build a local operator system that helps Henry run the Parcorp business alone with clear numbers, better decisions, and gradually increasing automation.

## Read before doing work
1. `vision.md`
2. `AGENTS.md`
3. the assigned task

## Project mode
This project is in operator-system design and implementation mode.
The first target is Step 1 from `vision.md`: a simple local dashboard with trustworthy data connections.

## Hard constraints
- local-first
- no auth for v1
- no production hardening for v1
- no overengineering
- Facebook should be integrated by the book via official API paths, not suspicious browser automation
- Google access should support both browser-assisted work and structured integration over time

## Deliverable style
- prefer practical architecture and implementation guidance
- keep docs high-value and non-bloated
- use high-level strategy docs for planning, not code tutorial examples

## Definition of done
A planning task is done when:
- the document is specific enough that implementation work can start
- integrations are broken down realistically by access method (API, export, browser, manual)
- screens, schema, API contracts, and architecture are explicit
- open questions are concrete and minimal
