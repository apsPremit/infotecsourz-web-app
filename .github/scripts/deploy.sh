#!/usr/bin/env bash
# Zero-downtime (blue/green) deploy. Runs on the server, inside the project folder.
#
# Two copies of the app exist: "blue" on BLUE_PORT and "green" on GREEN_PORT.
# nginx sends visitors to one of them. Each deploy:
#   1. finds which copy nginx is using now (the "live" one),
#   2. builds and starts the other copy with the new code,
#   3. waits until the new copy answers HEALTH_URL_PATH,
#   4. points nginx at the new copy,
#   5. stops the old copy.
# If anything fails before step 4, nginx is never touched and the site keeps
# running the old version.
#
# Manual rollback: `docker compose start <SERVICE_PREFIX><old colour>`, then
# change the port in NGINX_CONF back and run
# `sudo nginx -t && sudo systemctl reload nginx`.
#
# ---- Using this script in another project ------------------------------------
# Copy this file to .github/scripts/deploy.sh in that project and change ONLY
# the "Settings" block below. Nothing under it needs editing.
#
# That project's docker-compose.yml must have:
#   - two services named <SERVICE_PREFIX>blue and <SERVICE_PREFIX>green,
#   - container_name <CONTAINER_PREFIX>blue and <CONTAINER_PREFIX>green,
#   - host ports BLUE_PORT and GREEN_PORT (e.g. "7006:3000"),
#   - the green service behind the profile GREEN_PROFILE,
#   - `env_file: .env`.
# The app must answer HTTP 200 on HEALTH_URL_PATH.
#
# The server needs, once, by hand:
#   - NGINX_CONF containing `proxy_pass http://127.0.0.1:<BLUE_PORT>;`,
#   - passwordless sudo for grep, cat, sed, cp, `nginx -t` and
#     `systemctl reload nginx`, plus docker access for the SSH user.
#
# Every app on the server must use its own two ports; two apps sharing a port
# makes the deploy stop with "port ... is already used by".

set -euo pipefail

# ---- Settings: change these per project ---------------------------------------
NGINX_CONF=/etc/nginx/sites-available/app.infotecsourz.com.conf # this site's nginx file (CHANGE to the real file name)
BLUE_PORT=3000                          # host port of web-blue in docker-compose.yml
GREEN_PORT=3001                         # host port of web-green in docker-compose.yml
SERVICE_PREFIX=web-                     # compose services: web-blue, web-green
CONTAINER_PREFIX=infotecsourz-web-      # container_name: infotecsourz-web-blue / -green
GREEN_PROFILE=web-green                 # `profiles:` value on the green service
HEALTH_URL_PATH=/api/health             # returns HTTP 200 when the app is up

# ---- Nothing below needs changing ----------------------------------------------
export COMPOSE_PROFILES=$GREEN_PROFILE # lets compose see the green service

# ---- 1. Which copy is live? --------------------------------------------------
live_port=$(sudo -n grep -oE "proxy_pass +http://127\.0\.0\.1:($BLUE_PORT|$GREEN_PORT)" "$NGINX_CONF" |
  head -n 1 | grep -oE '[0-9]+$' || true)

if [ "$live_port" = "$BLUE_PORT" ]; then
  old=blue  new=green new_port=$GREEN_PORT
elif [ "$live_port" = "$GREEN_PORT" ]; then
  old=green new=blue  new_port=$BLUE_PORT
else
  echo "ERROR: $NGINX_CONF must contain 'proxy_pass http://127.0.0.1:$BLUE_PORT;' (or :$GREEN_PORT)."
  exit 1
fi
echo "Live: $old (:$live_port)  ->  deploying to: $new (:$new_port)"

# Stop early if some other container already uses the new port.
busy=$(docker ps --format '{{.Names}} {{.Ports}}' | grep ":$new_port->" | grep -v "^$CONTAINER_PREFIX$new " || true)
if [ -n "$busy" ]; then
  echo "ERROR: port $new_port is already used by: $busy"
  exit 1
fi

# ---- 2. Build and start the new copy ------------------------------------------
docker compose build --pull "$SERVICE_PREFIX$new"
docker compose up -d --force-recreate "$SERVICE_PREFIX$new"

# ---- 3. Wait until it is healthy (30 tries x 4s = 2 minutes) -----------------
echo "Waiting for http://127.0.0.1:$new_port$HEALTH_URL_PATH ..."
healthy=no
for _ in $(seq 1 30); do
  if curl -fsS --max-time 5 "http://127.0.0.1:$new_port$HEALTH_URL_PATH" >/dev/null 2>&1; then
    healthy=yes
    break
  fi
  sleep 4
done

if [ "$healthy" != yes ]; then
  echo "ERROR: $new did not become healthy. The site is still on $old."
  docker compose logs --tail=80 "$SERVICE_PREFIX$new" || true
  docker compose stop "$SERVICE_PREFIX$new" || true
  exit 1
fi

# ---- 4. Point nginx at the new copy -------------------------------------------
backup=$(mktemp)
sudo -n cat "$NGINX_CONF" >"$backup"
sudo -n sed -i -E "s#(proxy_pass +http://127\.0\.0\.1:)$live_port\b#\1$new_port#" "$NGINX_CONF"

if ! sudo -n nginx -t; then
  echo "ERROR: nginx rejected the new config. Restoring it; the site is still on $old."
  sudo -n cp "$backup" "$NGINX_CONF"
  rm -f "$backup"
  exit 1
fi
rm -f "$backup"
sudo -n systemctl reload nginx

# ---- 5. Stop the old copy (kept on disk for a manual rollback) ---------------
docker compose stop "$SERVICE_PREFIX$old" || true
docker image prune -f >/dev/null || true

echo "Done: $new is live on :$new_port"