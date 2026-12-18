#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="423"
SKILL_SLUG="doc-migration-breaking-change-guide"
REPO_URL="https://github.com/vbc-official/doc-migration-breaking-change-guide.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Version Range & Timeline" "Source version(s), target version, release date, and deprecation/EOL dates."
  printf '  - %s: %s\n' "Breaking Changes List" "Removed/renamed APIs, changed defaults, schema migrations, and runtime bumps."
  printf '  - %s: %s\n' "Migration Recipes & Codemods" "Before/after code examples, CLI upgrade scripts, or database migration commands."
  printf '  - %s: %s\n' "Verification & Rollback" "Smoke tests to confirm upgrade success and how to revert safely if issues arise."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Complete Migration Guide with Compatibility Matrix, Breaking Changes Table, Prerequisites, Before/After Recipes, Verification, and Rollback."
  printf '%s\n' "2. [ ] All Before/After code snippets verified against the target release."
  printf '%s\n' "3. [ ] Deprecation dates and replacement APIs explicitly stated."
  printf '%s\n' "4. [ ] Irreversible steps clearly flagged with pre-upgrade backup instructions."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
