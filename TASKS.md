# TASKS.md — Mira Setup and Execution

## Current Objective
- Get the minimum systems ready so coding can start safely and deploy fast.

## Human Tasks — Henry
- [ ] Provide/confirm any missing credentials or project IDs that block setup
- [ ] Review and approve deployed previews before public launch
- [ ] Later: rotate/migrate remaining plaintext OpenClaw secrets into 1Password-backed env
- [ ] Provide Supabase auth token or login path for CLI
- [ ] Provide Vercel auth token or login path for CLI

## AI Tasks — Mira
- [x] Configure web research capability
- [x] Configure private GitHub repo for workspace backups/versioning
- [x] Verify 1Password works when `.openclaw/.env` is loaded
- [x] Optimize core files and archive non-core extraction files
- [ ] Configure Supabase for `infoclaw` (blocked by auth)
- [ ] Configure Supabase for `adloop` (blocked by auth)
- [ ] Configure Vercel for `infoclaw` (blocked by auth)
- [ ] Configure Vercel for `adloop` (blocked by auth)
- [x] Finalize MVP `PLAN.md` for `infoclaw`
- [x] Finalize MVP `PLAN.md` for `adloop`
- [x] Spawn Claude Code worker for `infoclaw`
- [x] Spawn Claude Code worker for `adloop`
- [x] Verify wake/notification path when background workers finish or stop
- [ ] Review Claude Code results, commit, and prepare deploy step

## Notes
- Priority now: Supabase, Vercel, GitHub, repo setup, MVP plans, background coding.
- Keep extraction minimal; optimize again only when needed.
- Stack default: Bun, Next.js App Router, TypeScript, Supabase, Drizzle, Tailwind, shadcn, Sentry, Playwright, Vercel.
- Wake path for background workers: `openclaw system event --mode now`.
