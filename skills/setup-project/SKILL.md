---
name: setup-project
description: Use when bootstrapping or hardening a project before feature development. Best for phase 0 setup work: repository scaffolding, package/tool installation, env example files, database/bootstrap setup, CLI verification, testing harness setup, monitoring setup, and documenting how to run the stack safely. Use for Next.js/Supabase/Bun/Vercel/Sentry/Playwright/Drizzle project setup and when converting vague ideas into a repeatable setup checklist.
---

# Setup Project

This is the default phase-0 workflow.

## Goal

Create a safe, repeatable, production-minded starting point before feature coding.

## Rules

- Setup first.
- Write durable files, not just chat.
- Prefer `.env.example` over undocumented secrets.
- Verify installed CLIs instead of assuming.
- Add monitoring/error tracking early.
- Do not overscaffold speculative product features.

## Phase 0 checklist

1. Identify project type and stack.
2. Verify local repo state and remotes.
3. Verify required CLIs exist.
4. Create/update foundational docs:
   - `AGENTS.md`
   - `README.md`
   - `PLAN.md` or spec file
   - setup notes
5. Create `.env.example` with placeholders only.
6. Set up package manager and scripts.
7. Set up testing baseline.
8. Set up lint/typecheck/build baseline.
9. Set up monitoring/error tracking baseline.
10. Record decisions and next tasks.

## Standard stack defaults

- Bun
- Next.js App Router
- TypeScript
- Supabase Auth/DB/Storage
- Drizzle
- Tailwind + shadcn/ui
- Stripe Connect
- Vercel
- Sentry
- Playwright

## Outputs

A successful setup phase should leave behind:
- a documented repo
- explicit env examples
- working scripts
- known required CLIs
- clear next steps
- no secret leakage
