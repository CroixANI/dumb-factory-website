#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
case "${1:-}" in public|private) ;; *) echo "Usage: bash setup-github.sh public|private"; exit 2;; esac
for cmd in gh git curl; do command -v "$cmd" >/dev/null || { echo "Missing $cmd"; exit 1; }; done
test "$(git branch --show-current)" = main
test -z "$(git status --porcelain)"
sha=$(git rev-parse HEAD)
visibility=$1
repo=CroixANI/dumb-factory-website
api=repos/$repo
export GH_HOST=github.com GH_PROMPT_DISABLED=1
test "$(gh api user --jq .login)" = CroixANI
if [ ! -f .git/website-created ]; then
 gh repo create "$repo" "--$visibility" --description "Dumb Factory website"
 id=$(gh api "$api" --jq .id)
 echo "$id" > .git/website-created
fi
test "$(cat .git/website-created)" = "$(gh api "$api" --jq .id)"
test "$(gh api "$api" --jq .visibility)" = "$visibility"
url=https://github.com/$repo.git
git remote get-url origin >/dev/null 2>&1 || git remote add origin "$url"
test "$(git remote get-url origin)" = "$url"
if ! gh api "$api/commits/main" --jq .sha 2>/dev/null | grep -qx "${sha}"; then
 test "$(gh api "$api/branches" --jq length)" = 0
 git -c credential.helper= -c 'credential.helper=!gh auth git-credential' push -u origin main
fi
gh repo edit "$repo" --default-branch main
gh api -X PUT "$api/branches/main/protection" --input - --silent <<'JSON'
{
 "required_status_checks":{"strict":true,"checks":[{"context":"verify","app_id":15368}]},
 "enforce_admins":true,
 "required_pull_request_reviews":{"required_approving_review_count":0},
 "required_conversation_resolution":true,
 "allow_force_pushes":false,
 "allow_deletions":false,
 "restrictions":null
}
JSON
gh api "$api/branches/main/protection" --jq '[.required_status_checks.contexts,.enforce_admins.enabled,.required_pull_request_reviews.required_approving_review_count]'
if ! gh api "$api/pages" --silent 2>/dev/null; then
 gh api -X POST "$api/pages" -f build_type=workflow --silent
fi
for i in {1..12}; do
 if gh workflow run pages.yml --repo "$repo" --ref main; then break; fi
 test "$i" -lt 12 || exit 1
 sleep 5
done
for i in {1..30}; do
 run=$(gh run list -R "$repo" --workflow pages.yml --event workflow_dispatch --commit "${sha}" --limit 1 --json databaseId --jq '.[0].databaseId // empty')
 if [ -n "$run" ]; then break; fi
 sleep 3
done
test -n "$run"
gh run watch "$run" -R "$repo" --exit-status --interval 5
site=$(gh api "$api/pages" --jq .html_url)
echo "https://github.com/$repo"
echo "$site"
curl -fsSL --retry 5 --retry-all-errors --retry-delay 4 "$site" | grep 'Dumb Factory' >/dev/null
