#!/usr/bin/env bash
# Installs systemd USER units that run the daily article job at login, on screen unlock and at 13:00.
# Remove: systemctl --user disable --now 2connect-articles.timer 2connect-articles-unlock.service 2connect-articles.service
set -euo pipefail
APP=$(cd "$(dirname "$0")/../.." && pwd); UNITS=$HOME/.config/systemd/user
mkdir -p "$UNITS" "$HOME/.config/2connect-articles"
cat > "$UNITS/2connect-articles.service" <<UNIT
[Unit]
Description=2Connect daily articles
After=network-online.target

[Service]
Type=oneshot
ExecStart=$APP/scripts/editorial/run-daily.sh
TimeoutStartSec=3h
Environment=SSH_AUTH_SOCK=%t/keyring/ssh
Environment=DBUS_SESSION_BUS_ADDRESS=unix:path=%t/bus

[Install]
WantedBy=default.target
UNIT
cat > "$UNITS/2connect-articles-unlock.service" <<UNIT
[Unit]
Description=Start the 2Connect daily articles when the screen is unlocked

[Service]
ExecStart=$APP/scripts/editorial/watch-unlock.sh
Restart=always

[Install]
WantedBy=default.target
UNIT
cat > "$UNITS/2connect-articles.timer" <<UNIT
[Unit]
Description=2Connect daily articles, once a day

[Timer]
OnCalendar=*-*-* 13:00:00
Persistent=true

[Install]
WantedBy=timers.target
UNIT
systemctl --user daemon-reload
systemctl --user enable 2connect-articles.service
systemctl --user enable --now 2connect-articles.timer 2connect-articles-unlock.service
echo "Installed. Runs at login, on screen unlock and daily at 13:00 if it has not run yet."
