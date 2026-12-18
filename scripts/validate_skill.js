#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
