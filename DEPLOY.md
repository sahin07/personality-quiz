# Deploy to your VPS with Docker and SSH

This puts the site live on your own server at `https://whatmypersonality.com`, with a free HTTPS certificate that renews itself.

**What runs on the server**
- **app:** the website, in a Docker container.
- **caddy:** receives visitors on ports 80 and 443, gets the HTTPS certificate, compresses pages and sends visitors to the app.
- **Saved data:** results, votes and contact messages live in a Docker volume called `whatmypersonality_quiz-data`. Deploying new code never deletes them.

**What you need**
- A VPS with Ubuntu 22.04/24.04 or Debian 12, at least 1 GB RAM (2 GB is better for building) and 10 GB disk.
- SSH access as `root` or a user with `sudo`.
- Your domain's DNS settings.

## 1. Point your domain to the server (once)

In your domain company's DNS settings, add:

| Type | Name | Value |
|---|---|---|
| A | `@` | your server's IP address |
| A | `www` | your server's IP address |

DNS can take from a few minutes to a few hours. HTTPS only works after this.

## 2. Prepare the server (once)

From your computer, copy the setup script to the server and run it:

```bash
scp deploy/server-setup.sh root@YOUR_SERVER_IP:/root/
ssh root@YOUR_SERVER_IP "bash /root/server-setup.sh"
```

This script:
- installs Docker;
- turns on the firewall, allowing only SSH, HTTP and HTTPS;
- creates `/opt/whatmypersonality` and the settings file `/opt/whatmypersonality/.env`;
- sets up a daily backup of your saved data at 03:30, kept for 14 days.

Then check the settings:

```bash
ssh root@YOUR_SERVER_IP "nano /opt/whatmypersonality/.env"
```

| Setting | What to put |
|---|---|
| `DOMAIN` | `whatmypersonality.com` (no `https://`, no `www`) |
| `SITE_URL` | `https://whatmypersonality.com` |
| `EMAIL` | your email, for HTTPS certificate notices |
| `GA_ID` | your Google Analytics ID (`G-...`), or leave it empty |

Save with `Ctrl+O`, `Enter`, then `Ctrl+X`.

## 3. Put the site live

On your computer, open a terminal in the project folder and run:

```bash
./deploy/deploy.sh root@YOUR_SERVER_IP
```

- **Mac and Linux:** use the normal Terminal.
- **Windows:** use Git Bash or WSL.

The first build takes about 3–6 minutes. The script uploads the code, builds it on the server, starts it and checks that it runs. When you see "Site is running.", open `https://whatmypersonality.com`.

**To update the site later**, run the same command again. Saved results, votes and messages stay.

### Tip: log in without a password

On your computer, run this once:

```bash
ssh-keygen -t ed25519
ssh-copy-id root@YOUR_SERVER_IP
```

After that, `ssh` and `deploy.sh` won't ask for your password.

## Everyday commands (on the server)

```bash
cd /opt/whatmypersonality/app
docker compose --env-file ../.env ps                 # is it running?
docker compose --env-file ../.env logs -f app        # site logs (Ctrl+C to stop)
docker compose --env-file ../.env restart app        # restart the site
bash deploy/backup-now.sh                            # make a backup now
bash deploy/backup-now.sh restore ../backups/FILE    # restore a backup
```

**Read contact messages:**

```bash
docker run --rm -v whatmypersonality_quiz-data:/data alpine cat /data/messages.json
```

**Copy backups to your computer** (keep a copy off the server too):

```bash
scp -r root@YOUR_SERVER_IP:/opt/whatmypersonality/backups ./server-backups
```

## Changed a setting?

If you change `SITE_URL` or `GA_ID` in `.env`, run `./deploy/deploy.sh` again. These settings are built into the site, so a restart alone isn't enough.

## If something goes wrong

| Problem | What to do |
|---|---|
| HTTPS doesn't work / certificate error | Check that both DNS records point to the server and that ports 80 and 443 are open. Then see `docker compose --env-file ../.env logs caddy`. |
| "Site did not start" | The script shows the last 50 log lines. Most often the server ran out of memory during the build: use a server with 2 GB RAM, or add swap (below). |
| Go back to the previous version | On the server: `cd /opt/whatmypersonality && rm -rf app && mv app.old app && cd app && docker compose --env-file ../.env up -d --build` |

**Add 2 GB of swap** on a small server (once):

```bash
fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile && echo '/swapfile none swap sw 0 0' >> /etc/fstab
```

## What was tested

I couldn't download Docker's base images in my workspace, so I didn't build the image itself here. Instead, I ran the same build steps as the `Dockerfile`, with production packages only, as a non-root user, and with saved data in a separate folder. In that test, pages, the sitemap (73 addresses with your domain), saving results, drawing cards and the health check all worked. Run `deploy.sh` once and check the result to confirm it on your server.
