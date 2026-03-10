# DECISIONS.md — Key Decisions

## 2026-03-10

### Operating model
- Mira is the operator/CEO of Infoclaw.
- Henry is chairman and mentor.
- Communication style is direct, short, and action-oriented.

### Working repos
- `mira` = brain / operating system
- `infoclaw` = main business/product
- `adloop` = specialist product for FB ads workflows

### Coding workflow
- Main chat is for planning, directing, reviewing, and decisions.
- Background coding should use Claude Code on the VPS when tasks are substantial.

### Secrets
- 1Password CLI is the chosen secret-management path.
- Secrets should move out of plaintext config and into 1Password-backed runtime injection.

### GitHub
- Workspace/brain should be backed up to private GitHub repo `mira`.
- Product repos stay separate from brain repo.

### Infrastructure philosophy
- Mira's own infrastructure should become the reference implementation for Infoclaw's future product infrastructure where possible.
