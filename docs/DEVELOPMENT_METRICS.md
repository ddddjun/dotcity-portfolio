# Development metrics and test status

As of 2026-12-06 (KST). Numbers come from the private repository. Each figure says whether it was measured in a fresh run or taken from the project log.

## Timeline

| Item | Value | Source |
| --- | --- | --- |
| First commit | 2026-11-04 | git history |
| Latest commit (rights-analysis branch) | 2026-12-06 | git history |
| Commits | 161 on the rights-analysis branch, 156 on the main working branch (the branches share history) | git history |
| Development style | Solo founder. ChatGPT for product planning and design, Claude (Claude Code) for implementation, Codex for independent cross-verification before each approval. | project log |

## Codebase size (approximate, private)

| Item | Value |
| --- | --- |
| Browser ES modules | 88 modules, ~17,000 lines (rights-analysis branch) |
| Python services and data pipeline | ~30,000 lines (main branch) |
| Test files | 248 (172 Python, 76 JS) on the rights-analysis branch |

## Tests

| Suite | Result | When | How |
| --- | --- | --- | --- |
| JS regression (custom runner) | **624 test groups passed, 0 failed** | 2026-12-06 | Fresh run during the Stage 6-A work |
| Rights-analysis integration suite | 17 groups passed | 2026-12-06 | Fresh run |
| Targeted mutation checks (Stage 6-A policy) | 30/30 caught, plus 8/8 for a follow-up refinement | 2026-12-06 | Scratch copies only |
| Python unit tests | 3,549 run, 4 known pre-existing failures, 26 skipped | 2026-12-02 | **Last recorded run, not re-run for this document** |

Test data is mostly synthetic. Some fixtures are de-identified samples derived from real records; they stay private. Real-case checks ran only on read-only local copies, and their contents are not published.

The 4 Python failures are known and pre-date the current work. They are reported here, not hidden. They were not re-checked for this document.

## Verification practices

- **Independent re-verification:** each stage went through a separate review pass (Codex) before approval. This is a process for finding and reducing errors, not a guarantee that none remain.
- **Protection checks:** before and after each change, we confirmed that the original data hashes, protected databases and approved stages were unchanged.

## Stage history (rights analysis)

| Stage | Scope | Status |
| --- | --- | --- |
| 1 | Facts and claims normalization | Approved, committed on the main working branch |
| 2 | Integrated rights judgment | Approved, committed on the main working branch |
| 3 | Small-tenant priority (rules by date and region) | Approved, committed on the development branch |
| 4 | Distribution simulation, with execution cost | Approved, committed on the development branch |
| 5 | Buyer burden | Approved, committed on the development branch |
| 6-A | Calculator integration, hold-instead-of-zero, follow-ups | Approved, committed on the development branch on 2026-12-06 |
| 6-B | Visual rights panel, screen inputs for extra burden and execution-cost total | Planned |

Stages 3 to 6-A are committed on a development branch and have not been merged into the main working branch yet.

**Browser integration status:** stages 3 to 6-A pass their unit and integration test suites. Browser-level integration testing of these stages on the development branch is still in progress.
