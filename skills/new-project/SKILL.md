---
name: new-project
description: Use when the user says "new project", "scaffold", "start a new app", or wants to create a new repo from a template.
---

# /project - Create New Project

## When to use
Invoke with /project or "new project", "scaffold", "start a new app"

## Steps
1. Ask for: project name (kebab-case), template (b2b-saas | blank), visibility (public | private)
2. Run: `gh repo create <name> --<visibility> --clone && cd <name>`
3. If template selected: `cp -r ~/path/to/mira/templates/<template>/* .`
4. Initialize: `br init && br agents --add --force`
5. First commit: `git add -A && git commit -m "init: scaffold from template" && git push`
6. Report: "Project ready. Run br ready to see initial tasks."
