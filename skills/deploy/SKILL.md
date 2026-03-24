---
name: deploy
description: Use when the user wants to deploy, ship, push to production, or check deployment status.
---

# /deploy - Deploy Workflow

## When to use
Invoke with /deploy or "deploy", "ship", "push to prod"

## Steps
1. Verify all tests pass: `bun test`
2. Verify build succeeds: `bun run build`
3. Check git status is clean
4. Push to main: `git push origin main`
5. Verify deployment on Vercel dashboard
6. Report deployment status
