# Writing Step-by-Step Version Upgrade and Breaking-Change Guides (Viết hướng dẫn nâng cấp phiên bản và xử lý Breaking Change)

> **Category / Danh mục:** Technical & Business Writing | **Repository:** `vbc-official/doc-migration-breaking-change-guide` | **License:** MIT

- **EN:** Authors clear, low-risk version migration and breaking-change guides with impact matrices, before/after code diffs, automated codemod commands, and rollback instructions.
- **VI:** **Viết hướng dẫn nâng cấp phiên bản và xử lý Breaking Change** - Soạn thảo tài liệu chuyển đổi phiên bản ít rủi ro với ma trận tác động, mã nguồn trước-sau, lệnh codemod tự động và hướng dẫn khôi phục khi gặp sự cố.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Writing Step-by-Step Version Upgrade and Breaking-Change Guides** (**Viết hướng dẫn nâng cấp phiên bản và xử lý Breaking Change**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Shipping a major semantic version (e.g., v2.0 -> v3.0) of an SDK, API, CLI, or framework with breaking changes.
- Deprecating legacy endpoints, config keys, or runtime versions with a firm sunset timeline.
- Helping enterprise customers upgrade safely with minimal downtime.

**Sample Prompts (EN / VI):**
- *"Use `doc-migration-breaking-change-guide` to execute Writing Step-by-Step Version Upgrade and Breaking-Change Guides for my current project."*
- *"Áp dụng skill `doc-migration-breaking-change-guide` (Viết hướng dẫn nâng cấp phiên bản và xử lý Breaking Change) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Writing Step-by-Step Version Upgrade and Breaking-Change Guides."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Zero surprises: list every breaking change, deprecation, and minimum requirement change in an upfront summary matrix.
- Before/After diffs over prose: show the exact old code/config next to the exact new code/config.
- Safe upgrade path: document prerequisites, incremental upgrade order, verification tests, and rollback steps.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Version Range & Timeline** | Source version(s), target version, release date, and deprecation/EOL dates. |
| **Breaking Changes List** | Removed/renamed APIs, changed defaults, schema migrations, and runtime bumps. |
| **Migration Recipes & Codemods** | Before/after code examples, CLI upgrade scripts, or database migration commands. |
| **Verification & Rollback** | Smoke tests to confirm upgrade success and how to revert safely if issues arise. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Version Range & Timeline": "<Source version(s), target version, release date,>",
  "Breaking Changes List": "<Removed/renamed APIs, changed defaults, schema m>",
  "Migration Recipes & Codemods": "<Before/after code examples, CLI upgrade scripts,>",
  "Verification & Rollback": "<Smoke tests to confirm upgrade success and how t>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Publish the Executive Upgrade Summary & Compatibility Matrix
  - State minimum runtime/OS/dependency versions, estimated migration effort, and whether the upgrade is backward-compatible or requires downtime.
  - Summarize all breaking changes in a scannable table (`Area`, `Change`, `Impact Level`, `Action Required`).

### Step 2: Detail Pre-Upgrade Backups and Prerequisites
  - Specify required backups (database snapshot, config export), version pinning, and intermediate hops (e.g., 'Upgrade to v2.9 before v3.0').
  - Include automated codemod or linter commands if available to handle mechanical renames.

### Step 3: Write Before/After Migration Recipes
  - For every breaking change, show a labeled `Before (v2)` and `After (v3)` code or config block.
  - Explain edge cases, behavioral changes in defaults, and silent semantic differences.

### Step 4: Provide Post-Upgrade Verification Steps
  - List concrete smoke tests, health checks, or log assertions to confirm the upgraded system works end-to-end.
  - Highlight any deprecation warnings that should now be gone.

### Step 5: Document Safe Rollback Instructions
  - Explain how to downgrade packages or revert schema changes if a regression occurs.
  - Flag any one-way or irreversible migration steps upfront with explicit pre-upgrade backup instructions.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Before/After Rule: Never describe a code change solely in prose; always show both old and new snippets.
- Sunset Clarity: Every deprecation notice must include Deprecated-In version, Removal version, and Replacement path.
- Irreversibility Warning: Flag any one-way data or schema migration with a bold Warning before the command.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Hiding breaking behavioral changes (like changed default timeouts) inside a giant raw git commit log.
- [!] Forgetting to document intermediate version hops required for database migrations.
- [!] Omitting rollback steps or assuming upgrades always succeed on the first try.

### Verification Checklist
- [ ] Complete Migration Guide with Compatibility Matrix, Breaking Changes Table, Prerequisites, Before/After Recipes, Verification, and Rollback.
- [ ] All Before/After code snippets verified against the target release.
- [ ] Deprecation dates and replacement APIs explicitly stated.
- [ ] Irreversible steps clearly flagged with pre-upgrade backup instructions.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/doc-migration-breaking-change-guide.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\doc-migration-breaking-change-guide` (Windows) or `~/.gemini/config/plugins/doc-migration-breaking-change-guide` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/doc-migration-breaking-change-guide/` into `.agents/skills/doc-migration-breaking-change-guide` or `.claude/skills/doc-migration-breaking-change-guide`.

### Repository Layout / Cấu trúc tệp
```text
doc-migration-breaking-change-guide/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/doc-migration-breaking-change-guide/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
