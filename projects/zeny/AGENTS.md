# AGENTS.md — Zeny Project

## RULE 1 – ABSOLUTE (DO NOT EVER VIOLATE THIS)

You may NOT delete any file or directory unless I explicitly give the exact command in this session.

- This includes files you just created (tests, tmp files, scripts, etc.).
- You do not get to decide that something is "safe" to remove.
- If you think something should be removed, stop and ask. You must receive clear written approval before any deletion command is even proposed.

Treat "never delete files without permission" as a hard invariant.

---

## IRREVERSIBLE GIT & FILESYSTEM ACTIONS

Absolutely forbidden unless I give the exact command and explicit approval in the same message:

- git reset --hard
- git clean -fd
- rm -rf
- Any command that can delete or overwrite code/data

Rules:

1. If you are not 100% sure what a command will delete, do not propose or run it. Ask first.
2. Prefer safe tools: git status, git diff, git stash, copying to backups, etc.
3. After approval, restate the command verbatim, list what it will affect, and wait for confirmation.
4. When a destructive command is run, record in your response:
 - The exact user text authorizing it
 - The command run
 - When you ran it

If that audit trail is missing, then you must act as if the operation never happened.

---

## Node / JS Toolchain

- Use bun for everything JS/TS.
- ❌ Never use npm, yarn, or pnpm.
- Lockfiles: only bun.lock. Do not introduce any other lockfile.
- Target latest Node.js. No need to support old Node versions.
- Note: bun install -g <pkg> is valid syntax (alias for `bun add -g`). Do not "fix" it.

### Bun Standalone Executables (`bun build --compile`)

Bun’s “single‑file executable” means the output is one native binary file, not that your CLI must live in a single .ts source file.

From Bun’s docs, bun build --compile bundles your entire dependency graph (imported files + used packages) plus a copy of the Bun runtime into one executable:
- https://bun.sh/docs/bundler/executables


# Point at the entrypoint (example uses `./src/cli.ts`; in this repo the current entrypoint is `./apps/web` plus any future Zeny CLI entrypoint).

# build a self-contained executable for the current platform
bun build --compile ./src/cli.ts --outfile zeny

# cross-compile for a target platform/arch (examples)
bun build --compile --target=bun-linux-x64 ./src/cli.ts --outfile zeny
bun build --compile --target=bun-windows-x64 ./src/cli.ts --outfile zeny.exe
bun build --compile --target=bun-darwin-arm64 ./src/cli.ts --outfile zeny


Targets include libc + CPU variants (e.g. bun-linux-x64-musl, bun-linux-x64-baseline, bun-linux-x64-modern`) — use `baseline if you need compatibility with older x64 CPUs (avoids “Illegal instruction”).

---

## Project Architecture

Zeny is a zero-config AI agent hosting product that will grow into a web-based multi-agent orchestration system coordinated via Paperclip, Agent Mail, and background coding agents.

### A) Product + provisioning docs (current)
- Purpose: Canonical source for product architecture, provisioning workflow, onboarding flow, pricing logic, and implementation decisions.
- Key artifacts: vision.md, plan.md, AGENTS.md, and future implementation specs.

### 😎 Web app (`apps/web/`)
- Framework: Next.js 16.x (App Router) + React 19
- Orchestration: no vendor AI APIs for orchestration; coordinate Codex CLI / Claude Code / Gemini CLI via Agent Mail, with Paperclip as the high-level board
- Runtime/Tooling: Bun
- Hosting: Vercel
- Purpose: A UI to:
 - onboard users into Zeny
 - collect payment and bot configuration inputs
 - provision and monitor hosted Telegram AI agents
 - show durable operational state, progress, and health

### C) Provisioning / runtime layer (planned)
- Purpose: Hetzner provisioning, cloud-init bootstrap, NanoClaw deployment, Telegram webhook setup, and lifecycle management.
- Key artifacts: provider clients, provisioning jobs, health checks, and runtime contracts.

### D) Agent Mail integration (external)
- Purpose: Coordination substrate (threads, inbox/outbox, acknowledgements, file reservations).
- Role here: multi-agent collaboration for implementation work.

### E) Paperclip integration (external)
- Purpose: High-level task tracking, assignments, visibility, status, and execution orchestration.
- Role here: top-level board for project work; detailed handoffs can be treated in a Beads-like way.

---

## Repo Layout

```
zeny/
├── README.md
├── AGENTS.md
├── vision.md
├── plan.md
├── apps/
│   └── web/
│       ├── src/app/
│       ├── src/components/
│       ├── src/lib/
│       └── package.json
└── specs/                         # future implementation specifications
```

---

## Generated Files — NEVER Edit Manually

**Current state:** There are no checked-in generated source files in this repo.

If/when we add generated artifacts (e.g., provisioning manifests, derived config outputs, compiled prompt catalogs, generated SDK code):

- Rule: Never hand-edit generated outputs.
- Convention: Put generated outputs in a clearly labeled directory (e.g., `generated/`) and document the generator command adjacent to it.

---

## Code Editing Discipline

- Do not run scripts that bulk-modify code (codemods, invented one-off scripts, giant sed/regex refactors).
- Large mechanical changes: break into smaller, explicit edits and review diffs.
- Subtle/complex changes: edit by hand, file-by-file, with careful reasoning.

---

## Backwards Compatibility & File Sprawl

We optimize for a clean architecture now, not backwards compatibility.

- No "compat shims" or "v2" file clones.
- When changing behavior, migrate callers and remove old code.
- New files are only for genuinely new domains that don't fit existing modules.
- The bar for adding files is very high.

---

## Console Output

- Prefer structured, minimal logs (avoid spammy debug output).
- Treat user-facing UX as UI-first; logs are for operators/debugging.

---

## Tooling assumptions (recommended)

This section is a developer toolbelt reference (not an installer guarantee).

### Shell & Terminal UX
- zsh + oh-my-zsh + powerlevel10k
- lsd (or eza fallback) — Modern ls
- atuin — Shell history with Ctrl-R
- fzf — Fuzzy finder
- zoxide — Better cd
- direnv — Directory-specific env vars

### Languages & Package Managers
- bun — JS/TS runtime + package manager
- uv — Fast Python tooling
- rust/cargo — Rust toolchain
- go — Go toolchain

### Dev Tools
- tmux — Terminal multiplexer
- ripgrep (`rg`) — Fast search
- ast-grep (`sg`) — Structural search/replace
- lazygit — Git TUI
- bat — Better cat

### Coding Agents
- Claude Code — Anthropic's coding agent
- Codex CLI — OpenAI's coding agent
- Gemini CLI — Google's coding agent

### Cloud & Database
- PostgreSQL 18 — Database
- HashiCorp Vault — Secrets management
- Wrangler — Cloudflare CLI
- Supabase CLI — Supabase management
- Vercel CLI — Vercel deployment

### Orchestration Stack
1. Paperclip — High-level task board and orchestration
2. Agent Mail — Agent coordination via mail-like messaging
3. Beads-style task decomposition — Dependency-aware subtask/handoff thinking
4. cass — Unified agent history search
5. cm — Procedural memory for agents
6. ubs — Bug scanning with guardrails

---

## MCP Agent Mail — Multi-Agent Coordination

Agent Mail is available as an MCP server for coordinating work across agents.

### CRITICAL: How Agents Access Agent Mail

Coding agents (Claude Code, Codex, Gemini CLI) access Agent Mail NATIVELY via MCP tools.

- You do NOT need to implement HTTP wrappers, client classes, or JSON-RPC handling
- MCP tools are available directly in your environment (e.g., `macro_start_session`, `send_message`, `fetch_inbox`)
- If MCP tools aren't available, flag it to the user — they may need to start the Agent Mail server

DO NOT create HTTP wrappers or unify "client code" for agent-to-Agent-Mail communication — this is already handled by your MCP runtime.

What Agent Mail gives:
- Identities, inbox/outbox, searchable threads.
- Advisory file reservations (leases) to avoid agents clobbering each other.
- Persistent artifacts in git (human-auditable).

Core patterns:

1. Same repo
 - Register identity with the repo as project key.
 - Reserve files before editing when multiple agents may overlap.
 - Communicate in explicit threads tied to task or issue IDs.
 - Read inbox/thread resources before stepping on parallel work.

2. Macros vs granular:
 - Prefer macros when speed is more important than fine-grained control.
 - Use granular tools when you need explicit behavior.

Common pitfalls:
- "from_agent not registered" → register the agent with the correct project key.
- file reservation conflicts → adjust patterns, wait for expiry, or use non-exclusive reservation.

---

## Paperclip — High-Level Task Orchestration

Paperclip is the top-level system of record for:
- projects
- issues
- assignments
- visibility
- agent status
- execution flow

Rules:
- Treat Paperclip issues as the authoritative active work queue.
- Do not rely on chat as the source of truth for active tasks.
- If a task expands, create follow-up tasks or explicit handoffs instead of keeping the detail only in chat.
- Every task should point back to the repo context files it needs.

For detailed execution, think in a Beads-like way:
- explicit dependencies
- explicit handoffs
- concrete outputs
- persistent task state

---

## Read This Before Every Task

Before starting any task in Zeny:
1. Read `plan.md`
2. Read `AGENTS.md`
3. Read `vision.md` when the task affects product, architecture, pricing, onboarding, or provider choices
4. Read the active Paperclip task carefully

Do not skip this.

---

## Task Execution Protocol

Every task should include:
- why the task matters now
- what files to read first
- constraints / non-goals
- deliverable
- acceptance criteria
- next handoff

Execution rules:
- Reread `plan.md` before every task.
- Treat `plan.md` as the architecture boundary.
- If a task changes durable project state, update docs in the same turn.
- If a task reveals new dependencies, write them back into Paperclip or the relevant project docs.
- Prefer compounding progress: plan -> task -> execute -> review -> update docs -> next task.

---

## Safety / approvals

Always ask before:
- spending money on infrastructure beyond approved test usage
- changing pricing publicly
- exposing production credentials
- sending customer-facing messages or publishing public onboarding copy
- deleting live customer data
- changing the core provider strategy without human review
- running destructive filesystem or irreversible git cleanup commands

---

## Definition of done

A task is done when:
- the requested artifact exists
- relevant docs are updated
- acceptance criteria are satisfied
- risks or blockers are reported clearly
- the next logical step or dependency is identified

---

## Reporting rule

Report briefly:
- what changed
- what files changed
- what is next
- blockers, assumptions, or new dependencies

---

## Landing the Plane (Session Completion)

When ending a work session, you MUST complete ALL steps below. Work is NOT complete until git push succeeds.

MANDATORY WORKFLOW:

1. File issues for remaining work — Create or update Paperclip issues for anything that needs follow-up
2. Run quality gates (if code changed) — Tests, linters, builds
3. Update issue status — Close finished work, update in-progress items
4. PUSH TO REMOTE — This is MANDATORY:
   ```bash
   git pull --rebase
   git push
   git status  # MUST show up to date with origin
   ```
5. Verify — All changes committed AND pushed
6. Hand off — Provide context for next session

CRITICAL RULES:
- Work is NOT complete until git push succeeds
- NEVER stop before pushing — that leaves work stranded locally
- NEVER say "ready to push when you are" — YOU must push
- If push fails, resolve and retry until it succeeds
