# Roadmap

Status legend: ✅ implemented (local development) · 🔶 partly implemented / prototype · ⬜ planned

Everything below is pre-launch. "Implemented" means the feature exists in local development and is covered by tests. It does not mean the feature is deployed.

## Done

| Status | Item |
| --- | --- |
| ✅ | Auction listing search and detail, following court sale units and court terminology |
| ✅ | Sale-condition statement summary, including the occupant table and a case-history view |
| ✅ | Registry certificate and building-ledger PDF upload (rule-based extraction), with identity checks and newest-document protection |
| ✅ | Bid calculator with three scenarios, acquisition tax, fees, loan and simplified income tax |
| ✅ | Recommended bid |
| ✅ | Nearby real-transaction comparison by exclusive-area band (confirmed vs. candidate matches) |
| ✅ | Favorites and saved bid plans (local storage + account-store design) |
| ✅ | Rights analysis stages 1–2: facts and judgment (main working branch) |
| ✅ | Rights analysis stages 3–5: small-tenant priority, execution cost, distribution, buyer burden (development branch, not merged yet) |
| ✅ | Stage 6-A: rights analysis feeding the calculator at each bid price, holding instead of using zero when the amount cannot be determined, and structured follow-ups (development branch, not merged yet). The engine already accepts an expected extra burden and an execution-cost total, but there is no screen input for them yet (6-B). |
| ✅ | Encrypted backup tooling with an exclusion policy for sensitive data |

## In progress / prototype

| Status | Item |
| --- | --- |
| 🔶 | Map-based search: prototype on **synthetic data only**, not connected to real listings or real coordinates |
| 🔶 | Account sign-in and member storage: implemented against a gateway design, not yet verified with live OAuth providers |
| 🔶 | Nationwide transaction dataset: staged parsing and validation, not yet connected to the service UI |

## Planned

| Status | Direction |
| --- | --- |
| ⬜ | Auction analysis: broader analysis and buyer guides |
| ⬜ | UI/UX: clearer visual analysis views |
| ⬜ | Map-based discovery with real listings, after the data terms and location-data rules are checked |
| ⬜ | AI features on top of today's rule-based extraction. AI output is labelled, shown with its source and checked by the rule-based engine. It does not guarantee legal accuracy. |
| ⬜ | Launch preparation and public launch |

## Open questions we track

- **Official data:** the terms of use and redistribution rules for each official data source, checked before any public release
- **Location data:** rules for showing real locations on a map, checked before the map uses real listings
- **Legal review:** the rights-analysis explanations need a review against current statutes and court practice before launch

## Long-term vision

> **Not a current feature.** This describes a long-term vision for how the business could be run. Nothing below is implemented or scheduled.

Beyond building a real estate technology platform, dotcity. aims to explore an AI-native operating model in which a solo founder can scale product development, quality assurance, data operations, and customer support through specialized AI agents, while retaining human oversight and accountability.
