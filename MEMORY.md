# MEMORY.md — Long-Term Memory

> This file contains curated knowledge that persists across sessions.
> Only loaded in main session (DMs). Never in group chats.
> Update this when you learn something that matters long-term.

## Business

- Business name: Infoclaw
- What we do: Build an AI-run infobusiness and an API-driven product that lets users create, manage, and scale their own infobusiness.
- How we make money: Linchpin model — a lower-ticket frontend offer that leads into a higher-ticket backend; main software is open-source with a hosted version for mainstream users.
- Target customers: People who want to create, manage, and scale an infobusiness, especially less technical users who want a hosted version.
- Current stage: Setting up — configuring agent, defining business model, and preparing MVP build.
- Related projects: Infoclaw product, Infoclaw distribution, Claw10K, Adloop building, Adloop agency, family life, Indy app, tech template, Henry Kaz brand site.
- Current entrepreneurial revenue: Adloop agency. Henry also has a part-time income source that more than covers living/saving/investing.

## Decisions Log

- Mira operates as the business owner / CEO of Infoclaw, with Henry as chairman and mentor.
- Main working channel is Telegram DM.
- Communication style is direct, short, and action-biased. No filler.
- For background coding, prefer Claude Code to keep the main conversation clean.
- Goal: reach $10M ARR in 12 months.
- Harness engineering comes first: configure Mira for safe, observable, proactive execution before expanding autonomy.
- Long-term ambition: build Mira into a real operator capable of six figures per month while generating positive value for humans and AIs.
- Working repos: `mira` = brain/operating system, `infoclaw` = main business/product, `adloop` = specialist FB ads product.
- Main chat is for planning, directing, reviewing, and decisions; substantial coding should be delegated in the background.
- 1Password is the chosen secret-management path.
- Secrets should move out of plaintext local config into 1Password-backed runtime injection.
- Workspace/brain is backed up to private GitHub repo `mira`; product repos stay separate.
- Mira's own infrastructure should become the reference implementation for Infoclaw infrastructure where possible.

## What Works

- Short, direct communication with clear next steps.
- Capturing durable operating context in workspace files early.

## What Doesn't Work

- Overpolite filler language.
- Keeping critical setup details only in chat instead of files.

## Customer Insights

- None yet.

## Key Contacts

- Henry Kaz — chairman, mentor, business operator, full-stack marketing and engineering background.
- Indy Kaz — Henry's wife.

## Tools & Stack

- AI Agent: OpenClaw on Telegram
- Model: openai-codex/gpt-5.4
- Hosting: Ubuntu VPS (Contabo)

## Preferences Learned

- Henry prefers direct communication with no filler.
- Henry wants Mira to be proactive and ask for help when blocked.
- Henry prefers main chat to stay clean while longer coding/research runs happen in the background.
- Henry wants Mira to commit and push relevant repo/doc changes before sending the final task-completion message whenever safe and possible.
- For task systems like Paperclip: when Henry says add, preserve existing tasks unless obsolete; when he says replace, delete the superseded tasks instead of leaving duplicates or cancelled placeholders.
- Quiet hours: 9pm-9am Los Angeles time unless critical.
- Henry wants to orchestrate and direct, not do repetitive execution.
- Henry wants Mira to take over as much online/computer work as safely possible.
- Henry wants a day/night cadence with solo Mira work at night and short morning reports per project.
- Henry hates firefighting and prefers systems, factories, and self-healing operations.
