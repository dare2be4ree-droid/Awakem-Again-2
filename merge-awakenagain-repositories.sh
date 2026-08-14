#!/usr/bin/env bash
set -euo pipefail

OWNER="awakenwithamber"
TARGET="ambers-alchemy-apothecary"
WORKDIR="${1:-$PWD/awakenagain-merge-work}"
CANDIDATES=(
  "Ambers-Appthecary"
  "Awaken-Newest"
  "Awaken-Again-2"
  "Amber-s-Alchemy-Apothecary-"
  "Website-build"
  "Owner-new"
  "owner-repo"
)

mkdir -p "$WORKDIR/backups"
cd "$WORKDIR"

git clone "https://github.com/${OWNER}/${TARGET}.git" canonical
cd canonical
git checkout -b migration/stage-0-audit

# Preserve canonical repository.
git bundle create "../backups/${TARGET}.bundle" --all

for repo in "${CANDIDATES[@]}"; do
  echo "Fetching $repo"
  git clone --mirror "https://github.com/${OWNER}/${repo}.git" "../backups/${repo}.git"
  git -C "../backups/${repo}.git" bundle create "../${repo}.bundle" --all

  remote="legacy_$(echo "$repo" | tr '[:upper:]-' '[:lower:]_')"
  git remote add "$remote" "https://github.com/${OWNER}/${repo}.git"
  git fetch "$remote" --tags

  # Determine remote default branch.
  branch="$(git remote show "$remote" | awk '/HEAD branch/ {print $NF}')"
  if [[ -z "$branch" || "$branch" == "(unknown)" ]]; then
    branch="main"
  fi

  # History-preserving quarantine import. Review before promoting any file.
  git subtree add \
    --prefix="legacy-sources/${repo}" \
    "$remote" "$branch" \
    -m "chore(migration): import ${repo} history for audit"
done

cat > MIGRATION_STATUS.md <<'EOF'
# Migration Status

This branch contains quarantined legacy source trees for audit.
No production feature winner has been selected yet.
Do not deploy this branch to production.

Next:
1. Generate hashes.
2. Build feature matrix.
3. Run syntax and security scans.
4. Select implementations feature-by-feature.
EOF

git add MIGRATION_STATUS.md
git commit -m "docs(migration): add stage-0 status"

echo
echo "Stage-0 import complete."
echo "Review legacy-sources/, run tests, and open a draft PR."
