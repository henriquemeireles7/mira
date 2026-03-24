#!/bin/bash
# Run this once on any machine to connect mira to all coding tools

set -euo pipefail

MIRA_DIR="$(cd "$(dirname "$0")" && pwd)"

echo "Linking mira from: $MIRA_DIR"

# Claude Code - global skills and hooks
mkdir -p ~/.claude
ln -sfn "$MIRA_DIR/skills" ~/.claude/skills
ln -sfn "$MIRA_DIR/hooks" ~/.claude/hooks
echo "  Linked ~/.claude/skills and ~/.claude/hooks"

# Cursor - shares the same skills
mkdir -p ~/.cursor
ln -sfn "$MIRA_DIR/skills" ~/.cursor/skills
echo "  Linked ~/.cursor/skills"

# Codex - shares the same skills
mkdir -p ~/.codex
ln -sfn "$MIRA_DIR/skills" ~/.codex/skills
echo "  Linked ~/.codex/skills"

# OpenClaw - when needed later
# ln -sfn "$MIRA_DIR" ~/.openclaw/workspace

echo ""
echo "Symlinks created. Skills and hooks now shared across all tools."
