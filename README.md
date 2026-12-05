<div align="center">

# dotcity.

**Every dot makes the city.**

Data-Driven Real Estate Auction Intelligence

</div>

---

dotcity. is a data-driven real estate auction platform that helps buyers and investors make informed decisions through document analysis, market data, and financial simulations.

**Website:** [https://dotcity.app](https://dotcity.app) · A product by Softies Company.

> **Status:** The public portfolio is available at https://dotcity.app. The product itself is currently in development and has not yet been publicly launched.

---

## Product screens and demo

The screens below come from an isolated demo build that runs on **synthetic data only**. Every case number (`2099타경…`), address (`합성특별시 …`) and court name in them is made up.

The screenshots were taken before the dotcity. brand was applied to the product UI (see the [gallery](docs/GALLERY.md)).

![Auction search](screenshots/01-search-results.png)
*Auction search — results follow the court's own sale units.*

![Registry certificate summary](screenshots/04-registry-summary.png)
*Registry certificate (등기사항증명서) summary — rights the sale clears vs. rights that may stay with the buyer.*

![Rights analysis in the calculator](screenshots/05-rights-burden-held.png)
*Rights analysis in the bid calculator — when the facts are not enough, the amount is held instead of set to zero.*

More screens with English descriptions: **[Screenshot gallery](docs/GALLERY.md)** (search, sale-condition statement, registry, rights analysis, profit simulation, saved plans, guide).

**Demo video:** in preparation. It has not been recorded yet.

## The problem

Korean court auctions can be a good way to buy property, but first-time buyers face three hard problems:

1. **The documents are dense.** The key facts are spread across the court listing, the sale-condition statement (매각물건명세서), the registry certificate (등기사항증명서) and the building ledger (건축물대장). Each uses its own legal terms.
2. **The hidden cost is the hard part.** Some rights and tenant deposits are not cleared by the sale, and the buyer may have to take them over (인수). A low winning bid can still be a bad deal.
3. **Market comparison is noisy.** Public transaction data exists, but matching it to the same building and unit size is easy to get wrong.

dotcity. walks the user through **search → document review → rights and burden review → cost and profit simulation → bid preparation**, and shows where each number came from and what is still unknown.

### Product philosophy: with evidence, not guesses

- **Official information first.** The court's own case number, item number (물건번호) and sale unit come before any internal label.
- **Unknown ≠ zero.** Not collected, partly collected, failed, unconfirmed and truly zero are kept as different states. Missing data is never shown as "0 KRW" or "no risk".
- **Evidence with every number.** Results carry their source, reference date and limits. Our own estimates are labelled separately from official values.
- **Independent verification before approval.** Each analysis stage is re-checked by a different tool than the one that built it before it is approved.
- **No guarantees.** We do not promise profit or legal safety, and we do not treat two records as the same building without independent evidence.
- **Protect the user's work.** Saved plans and inputs are never reset silently.

## What works today

Status: ✅ implemented in local development · 🔶 prototype / partly implemented. "Implemented" means the feature runs locally and is covered by tests. It does not mean it is deployed.

| Status | Area | What the user can do |
| --- | --- | --- |
| ✅ | Auction search | Search listings by region, type and price. Results follow the court's sale units and terms. |
| ✅ | Listing detail | Case summary, component list, schedule and case history |
| ✅ | Document summaries | Structured summaries of the sale-condition statement (incl. the occupant table) and the registry certificate, with found / blank / not provided states |
| ✅ | PDF upload | Upload a registry certificate or building ledger PDF. It is attached only when it matches the listing, and an older document cannot replace a newer result. |
| ✅ | Rights analysis (stages 1–5) | Normalizes registry and tenant facts, identifies the base right that the sale extinguishes (말소기준권리 candidates), checks tenant opposability (대항력) and small-tenant priority repayment (소액임차인 최우선변제), estimates execution costs (집행비용), simulates the distribution (배당) at a bid price and splits the result into what the buyer may take over, what is cleared and what needs checking |
| ✅ | Calculator link (stage 6-A) | The calculator uses the rights-analysis result at each bid price. If the amount cannot be determined, profit is held instead of computed with zero. Items that need checking come with their evidence. |
| ✅ | Bid calculator | Three scenarios (expected market price / target sale price / target profit) with acquisition tax, loan, interest, fees, holding costs and a simplified income tax, plus a recommended bid |
| ✅ | Transaction comparison | Compare nearby public real-transaction records by exclusive-area band. Candidate matches are kept apart from confirmed ones. |
| ✅ | Saved plans and favorites | Save sale units and bid plans in the browser and resume them later |
| ✅ | Beginner guide | The auction process in plain language |
| 🔶 | Accounts | Sign-in and account storage are built against a gateway design but **not verified end-to-end with live OAuth providers** |
| 🔶 | Map search | **Prototype on synthetic data only.** Not connected to real listings or real locations. |

**Branch status:** rights-analysis stages 1–2 are on the main working branch. Stages 3–5 and 6-A are implemented and committed on a development branch and **have not been merged into the main working branch yet**. Unit and integration tests for these stages pass, but **browser-level integration testing on the development branch is still in progress**.

**Not on screen yet (planned, stage 6-B):** a visual rights-analysis panel, an input for an expected extra burden and an input for the execution-cost total. The engine already supports these values, but the screens to enter them do not exist yet.

## Development results and technical reliability

| | |
| --- | --- |
| Development period | 2026-11-04 to today, solo founder |
| Commits | 161 on the development branch (156 on the main working branch, shared history) |
| Codebase (private) | ~88 browser modules, ~30,000 lines of Python services and data pipeline |
| Test files | 248 (172 Python, 76 JavaScript) |
| JS regression suite | 624 groups passed, 0 failed (fresh run, 2026-12-06) |
| Python unit tests | 3,549 run, **4 known failures**, 26 skipped (last recorded run, 2026-12-02, not re-run since) |

How we keep the analysis trustworthy:

- **Staged design with contracts.** Each analysis stage has its own versioned contract and regression tests. A stage is integrated only after it is approved.
- **Independent verification before approval.** Each stage is re-checked by a different tool than the one that built it, as a process to find and remove errors before approval.
- **Additional automated checks.** Key calculations get extra checks in the test suite, including tests that confirm deliberate policy changes are caught.
- **Strict data protection.** Original data and operating databases are read-only during development, external calls are opt-in and limited, and credentials never enter the repository.

Details: [docs/DEVELOPMENT_METRICS.md](docs/DEVELOPMENT_METRICS.md).

## How we build with AI

dotcity. is built by a solo founder working with several AI tools. Each tool has its own role:

| Role | Tool | What it does |
| --- | --- | --- |
| Product planning and design | ChatGPT | Product direction, feature specs, review of plans and documents |
| Implementation | Claude (Claude Code) | Writes the code, tests and design notes from approved work orders |
| Cross-verification | Codex | Independently re-checks each stage before it is approved |
| Decisions and approval | Founder | Sets the scope, makes the product and policy decisions, and approves every commit |

- **The analysis engine is not an AI model.** The rights analysis and the calculator are deterministic, rule-based code. AI tools help build and verify that code. They do not make the judgments at run time.
- **No legal guarantee.** Cross-verification is a process for finding and reducing errors. It does not guarantee that every legal judgment is correct. Results must be checked against the court records and, where needed, a professional.

## Where we are going

Status: ✅ implemented · 🔶 prototype · ⬜ planned. Full list and our long-term vision (not a current feature): [ROADMAP.md](ROADMAP.md).

| Direction | Today | Next |
| --- | --- | --- |
| Auction analysis | ✅ Rights analysis and the calculator link | ⬜ Broader analysis and buyer guides |
| UI/UX and data visualization | ✅ Search, detail, document, calculator and plan screens | ⬜ Clearer visual analysis views |
| Map-based discovery | 🔶 Map prototype on **synthetic data only** | ⬜ Map-based discovery with real listings |
| AI features | ✅ Rule-based document extraction | ⬜ AI-assisted features. Rule-based checks stay the final word, with no legal guarantee. |
| Launch | ⬜ In development | ⬜ Public launch |

## Documents and public scope

- [ARCHITECTURE.md](ARCHITECTURE.md) — system shape, analysis pipeline at a high level, key terms (Korean / English)
- [ROADMAP.md](ROADMAP.md) — implemented, prototype and planned items
- [docs/DEVELOPMENT_METRICS.md](docs/DEVELOPMENT_METRICS.md) — numbers and test status
- [docs/GALLERY.md](docs/GALLERY.md) — screenshots with English descriptions

This public repository (**dotcity-portfolio**) holds documentation and reviewed screenshots (and a demo video once it is recorded).

The core codebase and proprietary data remain private. Additional technical demonstrations and implementation details may be provided upon request, subject to confidentiality and data protection requirements.

Not published: the core source code and algorithms, databases and internal data, raw court auction and real-transaction records, API keys and credentials, personal information, and internal operations and security details.

**Data in this portfolio:** screenshots and the demo use synthetic data. The terms of use for court auction and real-transaction data are checked before any of that data appears in public material.

## Disclaimer

dotcity. is an information and simulation tool. It is not legal, tax or investment advice. Court records and the user's own checks always take precedence.
