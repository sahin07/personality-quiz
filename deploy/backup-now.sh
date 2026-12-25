#!/usr/bin/env bash
# Run on the server to make a backup right now, or to restore one.
#   bash backup-now.sh                 make a backup in /opt/whatmypersonality/backups
#   bash backup-now.sh restore FILE    put a backup back (the site restarts)
set -euo pipefail
DIR=/opt/whatmypersonality
if [ "${1:-}" = restore ]; then
  FILE="$(realpath "${2:?Give the backup file}")"
  cd "$DIR/app" && docker compose --env-file "$DIR/.env" stop app
  docker run --rm -v whatmypersonality_quiz-data:/data -v "$(dirname "$FILE")":/b alpine sh -c "rm -rf /data/* && tar xzf /b/$(basename "$FILE") -C /data && chown -R 1000:1000 /data"
  docker compose --env-file "$DIR/.env" start app
  echo "Restored $FILE"
else
  docker run --rm -v whatmypersonality_quiz-data:/data:ro -v "$DIR/backups":/backups alpine tar czf "/backups/data-$(date +%F-%H%M).tar.gz" -C /data .
  ls -lh "$DIR/backups" | tail -3
fi
