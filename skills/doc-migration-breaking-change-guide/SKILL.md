---
name: doc-migration-breaking-change-guide
description: >-
  Use when: Shipping a major semantic version (e.g., v2.0 -> v3.0) of an SDK, API, CLI, or framework with breaking changes. Authors clear, low-risk version migration and breaking-change guides with impact matrices, before/after code diffs, automated codemod commands, and rollback instructions. Produces: Complete Migration Guide with Compatibility Matrix, Breaking Changes Table, Prerequisites, Before/After Recipes, Verification, and Rollback. | Kích hoạt khi cần: Viết hướng dẫn nâng cấp phiên bản và xử lý Breaking Change - Soạn thảo tài liệu chuyển đổi phiên bản ít rủi ro với ma trận tác động, mã nguồn trước-sau, lệnh codemod tự động và hướng dẫn khôi phục khi gặp sự cố..
---

# Writing Step-by-Step Version Upgrade and Breaking-Change Guides (Viết hướng dẫn nâng cấp phiên bản và xử lý Breaking Change)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Technical & Business Writing | **Repository:** `vbc-official/doc-migration-breaking-change-guide`
> **VI Summary:** Soạn thảo tài liệu chuyển đổi phiên bản ít rủi ro với ma trận tác động, mã nguồn trước-sau, lệnh codemod tự động và hướng dẫn khôi phục khi gặp sự cố.

## 1. When to Use / Khi nào kích hoạt
- Shipping a major semantic version (e.g., v2.0 -> v3.0) of an SDK, API, CLI, or framework with breaking changes.
- Deprecating legacy endpoints, config keys, or runtime versions with a firm sunset timeline.
- Helping enterprise customers upgrade safely with minimal downtime.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Zero surprises: list every breaking change, deprecation, and minimum requirement change in an upfront summary matrix.
- Before/After diffs over prose: show the exact old code/config next to the exact new code/config.
- Safe upgrade path: document prerequisites, incremental upgrade order, verification tests, and rollback steps.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Version Range & Timeline** | Source version(s), target version, release date, and deprecation/EOL dates. |
| **Breaking Changes List** | Removed/renamed APIs, changed defaults, schema migrations, and runtime bumps. |
| **Migration Recipes & Codemods** | Before/after code examples, CLI upgrade scripts, or database migration commands. |
| **Verification & Rollback** | Smoke tests to confirm upgrade success and how to revert safely if issues arise. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Before/After Rule: Never describe a code change solely in prose; always show both old and new snippets.
- Sunset Clarity: Every deprecation notice must include Deprecated-In version, Removal version, and Replacement path.
- Irreversibility Warning: Flag any one-way data or schema migration with a bold Warning before the command.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Hiding breaking behavioral changes (like changed default timeouts) inside a giant raw git commit log.
- [!] Forgetting to document intermediate version hops required for database migrations.
- [!] Omitting rollback steps or assuming upgrades always succeed on the first try.

### Verification Checklist
- [ ] Complete Migration Guide with Compatibility Matrix, Breaking Changes Table, Prerequisites, Before/After Recipes, Verification, and Rollback.
- [ ] All Before/After code snippets verified against the target release.
- [ ] Deprecation dates and replacement APIs explicitly stated.
- [ ] Irreversible steps clearly flagged with pre-upgrade backup instructions.
