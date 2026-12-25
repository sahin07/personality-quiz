#!/usr/bin/env bash
# Run ONCE on a new Ubuntu or Debian VPS, as root:
#   bash server-setup.sh
# It installs Docker, opens only the SSH, HTTP and HTTPS ports, makes the site folder and a daily backup.
set -euo pipefail
DIR=/opt/whatmypersonality

if ! command -v docker >/dev/null; then
  echo "Installing Docker..."
  curl -fsSL https://get.docker.com | sh
fi
systemctl enable --now docker

echo "Setting up the firewall (SSH, HTTP, HTTPS)..."
if command -v ufw >/dev/null || apt-get install -y ufw; then
  ufw allow OpenSSH
  ufw allow 80/tcp
  ufw allow 443/tcp
  ufw allow 443/udp
  ufw --force enable
fi

mkdir -p "$DIR/app" "$DIR/backups"
if [ ! -f "$DIR/.env" ]; then
  cat > "$DIR/.env" <<'ENV'
DOMAIN=whatmypersonality.com
SITE_URL=https://whatmypersonality.com
EMAIL=newscutezy@gmail.com
GA_ID=
ENV
  echo "Created $DIR/.env. Check it with: nano $DIR/.env"
fi

# Daily backup of saved results, votes and messages at 03:30, keeping 14 days.
cat > /etc/cron.d/whatmypersonality-backup <<CRON
30 3 * * * root docker run --rm -v whatmypersonality_quiz-data:/data:ro -v $DIR/backups:/backups alpine sh -c 'tar czf /backups/data-\$(date +\%F).tar.gz -C /data . && find /backups -name "data-*.tar.gz" -mtime +14 -delete' >/dev/null 2>&1
CRON

echo
echo "Server ready. Next: point your domain's DNS A record to this server's IP,"
echo "then run deploy/deploy.sh from your computer."
