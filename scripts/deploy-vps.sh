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

# Backup .env before git operations so it is never lost
if [ -f ".env" ]; then
  cp -f ".env" "$HOME/.good-ai-journalism.env.bak" 2>/dev/null || true
elif [ -f "$HOME/.good-ai-journalism.env.bak" ]; then
  echo "♻️ Restoring .env from $HOME/.good-ai-journalism.env.bak..."
  cp -f "$HOME/.good-ai-journalism.env.bak" ".env"
fi

echo "🚀 [1/6] Fetching latest code from origin/main..."
git fetch origin main
git reset --hard origin/main

# Restore .env if git reset affected it, and load variables
if [ ! -f ".env" ] && [ -f "$HOME/.good-ai-journalism.env.bak" ]; then
  cp -f "$HOME/.good-ai-journalism.env.bak" ".env"
fi
if [ -f ".env" ]; then
  sed -i 's|https://goodai.hahabid.com|https://goodai.id|g' .env 2>/dev/null || true
  cp -f ".env" "$HOME/.good-ai-journalism.env.bak" 2>/dev/null || true
  echo "✅ Loaded .env configuration from $APP_DIR/.env"
  set -a
  # shellcheck disable=SC1091
  source .env
  set +a
else
  echo "⚠️ File $APP_DIR/.env tidak ditemukan! Pastikan sudah membuat file .env di server."
fi

echo "📦 [2/6] Installing dependencies..."
npm ci --prefer-offline --no-audit

echo "🏗️ [3/6] Building production SSR bundle (Nitro node-server)..."
rm -rf .output node_modules/.nitro
npm run build

# Copy existing uploaded files into .output/public/uploads so Nitro can also serve them
if [ -d "public/uploads" ]; then
  mkdir -p .output/public/uploads
  cp -rn public/uploads/. .output/public/uploads/ || true
fi
# Compatibility symlinks in case Nginx uses `alias` + `try_files $uri` (Nginx ticket #97)
[ -d ".output/public/assets" ] && ln -sfn . .output/public/assets/assets || true
[ -d "public/fonts" ] && ln -sfn . public/fonts/fonts || true
[ -d "public/uploads" ] && ln -sfn . public/uploads/uploads || true
chmod -R o+rX .output public 2>/dev/null || true

echo "🗄️ [4/6] Pushing Drizzle MySQL schema changes..."
if npx drizzle-kit push --force; then
  echo "🌱 [5/6] Ensuring initial seed data exists..."
  npx tsx src/db/seed.ts || echo "⚠️ Seed warning: continuing deployment..."
else
  echo "⚠️ Database push skipped/failed (pastikan DATABASE_URL di file .env sudah sesuai). Continuing to start PM2..."
fi

echo "🔄 [6/6] Restarting PM2 process cleanly..."
APP_PORT="${PORT:-3005}"
if pm2 describe good-ai-journalism > /dev/null 2>&1; then
  pm2 delete good-ai-journalism || true
fi
# Ensure no orphan process is holding the port
fuser -k "${APP_PORT}/tcp" 2>/dev/null || true
sleep 1
pm2 start ecosystem.config.cjs --update-env
pm2 save

# Warm up SSR chunks & cache (both Home and Admin Login)
sleep 2
curl -s -o /dev/null -w "  ✓ Warmup / -> HTTP %{http_code}\n" "http://127.0.0.1:${APP_PORT}/" || true
curl -s -o /dev/null -w "  ✓ Warmup /admin/login -> HTTP %{http_code}\n" "http://127.0.0.1:${APP_PORT}/admin/login" || true

echo "✅ Deployment completed successfully at $(date -Iseconds)!"
