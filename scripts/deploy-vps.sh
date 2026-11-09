#!/usr/bin/env bash
# =============================================================================
# Zero-Downtime VPS Deployment Script — AI for Good Journalism
# Dipanggil otomatis oleh GitHub Actions atau manual di VPS:
#   ./scripts/deploy-vps.sh
# =============================================================================
set -euo pipefail

APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$APP_DIR"

mkdir -p logs public/uploads backups/mysql

# Load environment variables from .env if present
if [ -f ".env" ]; then
  set -a
  # shellcheck disable=SC1091
  source .env
  set +a
fi

echo "🚀 [1/6] Fetching latest code from origin/main..."
git fetch origin main
git reset --hard origin/main

echo "📦 [2/6] Installing dependencies..."
npm ci --prefer-offline --no-audit

echo "🏗️ [3/6] Building production SSR bundle (Nitro node-server)..."
npm run build

# Copy existing uploaded files into .output/public/uploads so Nitro can also serve them
if [ -d "public/uploads" ]; then
  mkdir -p .output/public/uploads
  cp -rn public/uploads/. .output/public/uploads/ || true
fi

echo "🗄️ [4/6] Pushing Drizzle MySQL schema changes..."
if npx drizzle-kit push --force; then
  echo "🌱 [5/6] Ensuring initial seed data exists..."
  npx tsx src/db/seed.ts || echo "⚠️ Seed warning: continuing deployment..."
else
  echo "⚠️ Database push skipped/failed (pastikan DATABASE_URL di file .env sudah sesuai). Continuing to start PM2..."
fi

echo "🔄 [6/6] Reloading PM2 process..."
if pm2 describe good-ai-journalism > /dev/null 2>&1; then
  pm2 reload ecosystem.config.cjs --update-env
else
  pm2 start ecosystem.config.cjs
fi
pm2 save

echo "✅ Deployment completed successfully at $(date -Iseconds)!"
