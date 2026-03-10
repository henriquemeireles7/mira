# TASKS.md — Infoclaw Setup

## Current Milestone

- Configure Mira fully with the access and operating setup needed to run Infoclaw.

## Human Tasks — Henry

- [ ] Ensure OpenClaw runtime loads `/home/ubuntu/.openclaw/.env` automatically for Mira
- [ ] Confirm whether we should migrate existing OpenClaw secrets into 1Password now
- [ ] Review and approve generated `AGENTS.md` files in `infoclaw` and `adloop`
- [ ] Decide exact social handles/account names for Mira, Infoclaw, and Adloop
- [ ] Review external skills installed from ClawHub and approve/trim the set

## AI Tasks — Mira

- [x] Configure web research capability (search + reading workflow)
- [x] Configure private GitHub repo for workspace backups/versioning
- [x] Verify 1Password works when `.openclaw/.env` is sourced manually
- [ ] Review and apply OpenClaw best practices
- [ ] Document secret migration plan from local config to 1Password
- [ ] Tighten OpenClaw config and remove plaintext secrets after migration
- [ ] Verify Mira can access core business systems safely
- [ ] Design operator visibility dashboard / audit trail outside the VPS
- [ ] Research and evaluate additional ClawHub skills for GitHub, Vercel, Sentry, Playwright, and frontend workflows
- [ ] Create v1 workflow system for PLAN / CODE / REVIEW / DEPLOY
- [ ] Bootstrap `infoclaw` repo with v1 docs and setup-first coding workflow
- [ ] Refine `adloop` repo docs and workflow for API-first + monitoring-first execution

## Notes

- Built-in OpenClaw web search/fetch is already available and working.
- Keep secrets out of chat and out of git.
- Use Bun, Next.js App Router, TypeScript, Supabase Auth/DB/Storage, Drizzle, Tailwind + shadcn, Stripe Connect, and Vercel across projects.
- AI work should optimize for safety-first, schema-first, test-first, production-ready, and monitoring-first execution.
- Prefer background Claude Code workflows for substantial coding work.
