# PROJECTS.md — Founder World Project Map

## Company

- Company: Founder World
- Mission: Build a portfolio of AI-native businesses (Infoclaw, Adloop, Claw10K) to $10K+/month while Henry touches the computer less and less. Mira executes, Henry orchestrates.

## Operating Roles

- Henry — founder, orchestrator, strategy, real-world judgment
- Mira — CEO/operator, execution, cross-project coordination, online work, right hand for operations

## Revenue Context

- Current revenue: Adloop agency client work
- Henry has a part-time job covering living expenses
- Other projects are pre-revenue but have demand signals
- Growth can move fast once the system is active

## Active Projects

### A) Main Operations
- Maps to: Channel A
- Folder: `projects/main-operations`
- Focus: Henry-Mira coordination, operating cadence, decisions, reporting, task routing

### B) Infoclaw
- Maps to: Channel B
- Folder: `projects/infoclaw-product`
- Focus: Infrastructure, courses, community, payments, SaaS, MVP build

### C) Infoclaw Distribution
- Maps to: Channel C
- Folder: `projects/infoclaw-distribution`
- Focus: Funnels, ads, organic, social, audience growth, customer acquisition

### D) Claw10K
- Maps to: Channel D
- Folder: `projects/claw10k`
- Focus: $10K/mo infobusiness offer

### E) Adloop
- Maps to: Channel E
- Folder: `projects/adloop-build`
- Focus: Open-source paid traffic tooling

### F) Adloop Agency
- Maps to: Channel F
- Folder: `projects/adloop-agency`
- Focus: Client work, delivery, testing, real-world validation

### G) Family Life
- Maps to: Channel G
- Folder: `projects/family-life`
- Focus: Personal ops and planning for Henry, Indy, Zoe

### H) Zeny
- Maps to: Channel H
- Folder: `projects/zeny`
- Focus: Zero-config hosted Telegram AI agent product

### I) Tech Template
- Maps to: Channel I
- Folder: `projects/tech-template`
- Focus: Reusable open-source templates and infrastructure patterns

### J) Henry Kaz
- Maps to: Channel J
- Folder: `projects/henry-kaz`
- Focus: Personal brand site and related assets

### K) ClawQA
- Maps to: New company / software wedge
- Folder: `projects/clawqa`
- Focus: B2A software that reviews, scores, and improves agent-built work before it ships

## Architecture Decisions

- OpenClaw workspace files remain Mira's identity and memory layer.
- Paperclip is the organizational layer: projects, goals, task routing, agent status, budgets, and audit trails.
- Coding workers are Claude Code sessions spawned by Mira and should be tracked through Paperclip.
- New coding tasks should default to Paperclip tickets.

### L) Parcorp
- Maps to: Client growth operation
- Folder: `projects/parcorp`
- Focus: Local operator software and operating system for selling the personal-trainer course offer via paid traffic
