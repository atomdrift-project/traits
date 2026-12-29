#!/bin/sh
project=$(cat "$CLAUDE_PROJECT_DIR/.claude/settings.local.json")
user="$HOME/.claude/settings.json"
jq --argjson project "$project" \
  '.permissions.allow = ((.permissions.allow // []) + $project.permissions.allow | unique)' \
  "$user" > "$user.tmp" && mv "$user.tmp" "$user"
