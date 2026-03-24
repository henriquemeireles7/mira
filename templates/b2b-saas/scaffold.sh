#!/bin/bash
# B2B SaaS project scaffold
# Usage: ./scaffold.sh <project-name>

set -euo pipefail

PROJECT_NAME="${1:?Usage: ./scaffold.sh <project-name>}"

echo "Scaffolding $PROJECT_NAME..."

# Initialize beads_rust
br init && br agents --add --force

# Install dependencies
bun install

# Create .env.example
cat > .env.example << 'ENVEOF'
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Stripe
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
ENVEOF

echo "Scaffold complete for $PROJECT_NAME"
echo "Next: copy .env.example to .env.local and fill in values"
