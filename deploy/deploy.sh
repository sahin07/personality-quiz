#!/usr/bin/env bash
# Run on YOUR computer, from the project folder, to put the latest code live:
#   ./deploy/deploy.sh root@YOUR_SERVER_IP
# Works on Mac, Linux and Windows (Git Bash or WSL). Needs ssh and tar, which they all have.
# Saved results, votes and messages are kept: they live in a Docker volume, not in the code folder.
set -euo pipefail
HOST="${1:?Usage: ./deploy/deploy.sh user@server}"
DIR=/opt/whatmypersonality
cd "$(dirname "$0")/.."

echo "1/3 Uploading the code to $HOST..."
tar czf - \
  --exclude=node_modules --exclude=.next --exclude=data/store --exclude=art-classic \
  --exclude='*.tsbuildinfo' --exclude=next-env.d.ts --exclude='.env' --exclude='.env.local' --exclude='*.zip' \
  . | ssh "$HOST" "rm -rf $DIR/app.new && mkdir -p $DIR/app.new && tar xzf - -C $DIR/app.new"

echo "2/3 Building and starting the site (takes a few minutes the first time)..."
ssh "$HOST" "set -e
  cd $DIR
  rm -rf app.old && { [ -d app ] && mv app app.old || true; } && mv app.new app
  cd app
  docker compose --env-file $DIR/.env up -d --build --remove-orphans
  docker image prune -f >/dev/null"

echo "3/3 Checking the site..."
ssh "$HOST" "cd $DIR/app && for i in \$(seq 1 30); do s=\$(docker compose --env-file $DIR/.env ps app --format '{{.Health}}'); [ \"\$s\" = healthy ] && echo 'Site is running.' && exit 0; sleep 3; done; echo 'Site did not start. Logs:'; docker compose --env-file $DIR/.env logs --tail=50 app; exit 1"
