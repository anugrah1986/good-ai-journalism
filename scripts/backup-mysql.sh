#!/usr/bin/env bash
# =============================================================================
# Automated MySQL Daily Backup Script — AI for Good Journalism
# Jadwalkan via crontab (setiap jam 02:00 pagi):
#   0 2 * * * /var/www/good-ai-journalism/scripts/backup-mysql.sh >> /var/www/good-ai-journalism/logs/backup.log 2>&1
# =============================================================================
set -euo pipefail

APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BACKUP_DIR="${BACKUP_DIR:-$APP_DIR/backups/mysql}"
RETENTION_DAYS="${RETENTION_DAYS:-14}"
TIMESTAMP="$(date +"%Y-%m-%d_%H-%M-%S")"

# Load .env jika ada
if [ -f "$APP_DIR/.env" ]; then
  set -a
  # shellcheck disable=SC1091
  source "$APP_DIR/.env"
  set +a
fi

DB_NAME="${DB_NAME:-good_ai_journalism}"
DB_USER="${DB_USER:-root}"
DB_PASS="${DB_PASS:-}"
DB_HOST="${DB_HOST:-127.0.0.1}"
DB_PORT="${DB_PORT:-3306}"

mkdir -p "$BACKUP_DIR"

OUT_FILE="$BACKUP_DIR/${DB_NAME}_${TIMESTAMP}.sql.gz"

echo "[$(date -Iseconds)] Starting MySQL backup for database '$DB_NAME'..."

if [ -n "$DB_PASS" ]; then
  MYSQL_PWD="$DB_PASS" mysqldump \
    --host="$DB_HOST" \
    --port="$DB_PORT" \
    --user="$DB_USER" \
    --single-transaction \
    --quick \
    --routines \
    "$DB_NAME" | gzip -9 > "$OUT_FILE"
else
  mysqldump \
    --host="$DB_HOST" \
    --port="$DB_PORT" \
    --user="$DB_USER" \
    --single-transaction \
    --quick \
    --routines \
    "$DB_NAME" | gzip -9 > "$OUT_FILE"
fi

echo "[$(date -Iseconds)] Backup saved: $OUT_FILE ($(du -h "$OUT_FILE" | cut -f1))"

# Hapus backup yang lebih tua dari RETENTION_DAYS (default 14 hari)
find "$BACKUP_DIR" -type f -name "${DB_NAME}_*.sql.gz" -mtime +"$RETENTION_DAYS" -delete
echo "[$(date -Iseconds)] Cleaned up backups older than $RETENTION_DAYS days."
