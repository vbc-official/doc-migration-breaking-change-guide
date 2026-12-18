import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
