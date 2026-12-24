#!/usr/bin/env bash
# Starts the daily article job whenever the screen is unlocked. The job itself runs at most once a day.
dbus-monitor --system "type='signal',interface='org.freedesktop.DBus.Properties',member='PropertiesChanged',path_namespace='/org/freedesktop/login1/session'" 2>/dev/null |
  awk '/string "LockedHint"/ { want = 1; next } want && /boolean false/ { print "unlock"; fflush(); want = 0; next } want && /boolean/ { want = 0 }' |
  while read -r _; do systemctl --user start --no-block 2connect-articles.service; done
