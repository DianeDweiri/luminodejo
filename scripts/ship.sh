#!/usr/bin/env bash
set -e
msg="$*"
[ -z "$msg" ] && { echo 'Add a message: ./scripts/ship.sh "what you changed"'; exit 1; }

echo "Folder: $(pwd)"
echo "Repo:   $(git remote get-url origin 2>/dev/null || echo 'no remote yet')"

echo "Checking the code..."
npx tsc --noEmit

git add -A

if git diff --cached --name-only | grep -E '(^|/)\.env' | grep -v '\.env\.example'; then
  echo "STOP: an .env file is staged. Not committing."
  git reset -q
  exit 1
fi

if git diff --cached --quiet; then
  echo "Nothing to commit."
  exit 0
fi

git status --short
git commit -m "$msg"
git push
echo "Pushed. Vercel will deploy in about a minute."
