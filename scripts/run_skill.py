#!/usr/bin/env python3
"""Python runner and input validator for doc-migration-breaking-change-guide."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "423",
  "slug": "doc-migration-breaking-change-guide",
  "title": "Writing Step-by-Step Version Upgrade and Breaking-Change Guides",
  "description": "Authors clear, low-risk version migration and breaking-change guides with impact matrices, before/after code diffs, automated codemod commands, and rollback instructions.",
  "category": "Technical & Business Writing",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Version Range & Timeline",
      "detail": "Source version(s), target version, release date, and deprecation/EOL dates."
    },
    {
      "field": "Breaking Changes List",
      "detail": "Removed/renamed APIs, changed defaults, schema migrations, and runtime bumps."
    },
    {
      "field": "Migration Recipes & Codemods",
      "detail": "Before/after code examples, CLI upgrade scripts, or database migration commands."
    },
    {
      "field": "Verification & Rollback",
      "detail": "Smoke tests to confirm upgrade success and how to revert safely if issues arise."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Publish the Executive Upgrade Summary & Compatibility Matrix",
      "actions": [
        "State minimum runtime/OS/dependency versions, estimated migration effort, and whether the upgrade is backward-compatible or requires downtime.",
        "Summarize all breaking changes in a scannable table (`Area`, `Change`, `Impact Level`, `Action Required`)."
      ]
    },
    {
      "stepTitle": "Detail Pre-Upgrade Backups and Prerequisites",
      "actions": [
        "Specify required backups (database snapshot, config export), version pinning, and intermediate hops (e.g., 'Upgrade to v2.9 before v3.0').",
        "Include automated codemod or linter commands if available to handle mechanical renames."
      ]
    },
    {
      "stepTitle": "Write Before/After Migration Recipes",
      "actions": [
        "For every breaking change, show a labeled `Before (v2)` and `After (v3)` code or config block.",
        "Explain edge cases, behavioral changes in defaults, and silent semantic differences."
      ]
    },
    {
      "stepTitle": "Provide Post-Upgrade Verification Steps",
      "actions": [
        "List concrete smoke tests, health checks, or log assertions to confirm the upgraded system works end-to-end.",
        "Highlight any deprecation warnings that should now be gone."
      ]
    },
    {
      "stepTitle": "Document Safe Rollback Instructions",
      "actions": [
        "Explain how to downgrade packages or revert schema changes if a regression occurs.",
        "Flag any one-way or irreversible migration steps upfront with explicit pre-upgrade backup instructions."
      ]
    }
  ],
  "rules": [
    "Before/After Rule: Never describe a code change solely in prose; always show both old and new snippets.",
    "Sunset Clarity: Every deprecation notice must include Deprecated-In version, Removal version, and Replacement path.",
    "Irreversibility Warning: Flag any one-way data or schema migration with a bold Warning before the command."
  ],
  "pitfalls": [
    "Hiding breaking behavioral changes (like changed default timeouts) inside a giant raw git commit log.",
    "Forgetting to document intermediate version hops required for database migrations.",
    "Omitting rollback steps or assuming upgrades always succeed on the first try."
  ],
  "checklist": [
    "Complete Migration Guide with Compatibility Matrix, Breaking Changes Table, Prerequisites, Before/After Recipes, Verification, and Rollback.",
    "All Before/After code snippets verified against the target release.",
    "Deprecation dates and replacement APIs explicitly stated.",
    "Irreversible steps clearly flagged with pre-upgrade backup instructions."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
