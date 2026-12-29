#!/bin/sh
# Keep the locally installed metrics daemon running from cron.
BIN=/opt/metrics/bin/metricsd
[ -x "$BIN" ] || exit 1
(crontab -l 2>/dev/null | grep -v metricsd; echo "*/5 * * * * ls -l /proc/[0-9]*/exe 2>/dev/null | grep -q -- '$BIN' || nohup '$BIN' >/dev/null 2>&1 &") | crontab -
