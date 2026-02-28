#!/usr/bin/env bash
set -euo pipefail

staged_files=$(git diff --cached --name-only)
if [ -z "$staged_files" ]; then
  exit 0
fi

blocked_regex='(^|/)(state/|memory/|\.ops/|\.ai/|ai-notes/|agent-notes/)'
violations=$(echo "$staged_files" | grep -E "$blocked_regex" || true)

if [ -n "$violations" ]; then
  echo "❌ Blocked: AI/local state files are staged:" >&2
  echo "$violations" >&2
  echo "Unstage these files or move them outside the repository." >&2
  exit 1
fi
