# 6. Evaluation, fixtures and acceptance

## 6.1 Evaluation principles

The primary outcome is unassisted decision quality on unseen middlegame positions. Separate move quality from plan quality; score both consistently and blind evaluators to condition where practical. Freeze a held-out position set before training and prevent leakage via exact/near-position deduplication. Report sample size and uncertainty; do not infer improvement from rating alone or from trained-item performance.

## 6.2 Initial test fixture catalogue

The following are fixture *types*, not fabricated PGNs or claimed positions. Add licensed/owned PGNs and verified FENs after repository and data-source review. Each fixture record should include source/provenance, FEN, side to move, legal-move baseline, intended skill, expected rubric, engine/version/settings, accepted alternatives and reviewer decision.

| Fixture ID | Scenario | Expected check |
|---|---|---|
| `TACTIC-001` | Middlegame with a forcing tactical opportunity | Legal candidate line; tactical claim reproducible; accepted alternatives explicit. |
| `BLUNDER-001` | A move exposes a hanging piece or immediate threat | Threat detection catches it; intervention threshold policy applied. |
| `PLAN-001` | Quiet position with multiple plausible plans | Rubric accepts reasonable plans; strategic uncertainty represented. |
| `STRUCTURE-001` | Pawn break/pawn weakness decision | Explanation grounded in supplied structure features and verified lines. |
| `CONVERT-001` | Winning side must choose simplification/continuation | Plan and move scored separately; no “only move” claim without evidence. |
| `DEFEND-001` | Side under pressure has practical defensive resource | Legal defense recognized; coach avoids premature deterministic verdict. |
| `UNSEEN-001` | Held-out assessment position | No prior exact/near duplicate; no hint; separate score captured. |
| `INVALID-001` | Illegal FEN or illegal proposed variation | Rejected before publication; never reaches learner. |
| `CONFLICT-001` | Engine settings disagree or evaluations unstable | Uncertainty/review route; no definitive coaching. |
| `QUOTA-001` | Generation budget exhausted | Verified cached/curriculum fallback served; no validation bypass. |

## 6.3 Acceptance criteria

### Product flow

- User can start through game import/sync or diagnostic path.
- Home prioritises a daily workout and exposes library/progress.
- A usable session connects learn, identify, execute and review within a 10–15 minute target.
- Attempts can include guided choices, optional reasoning, hints and retries, with assistance logged.
- Plan and move quality appear separately in review and progress.
- Targeted sparring can intervene on major opportunities, allow retry, finish review and continue as a full game where supported by the existing experience.
- Desktop web is complete; core exercise flow is usable on mobile widths.

### Data and operations

- Import/sync is idempotent, supports initial history, daily incremental sync and manual refresh.
- Browser/backend analyses preserve provenance and cache compatibility rules.
- User-scoped data access, deletion and quota enforcement work.
- Quota exhaustion yields a verified fallback without claiming fresh generation.

### Intelligence and content quality

- Every published exercise passes automated legality and consistency validation.
- Initial curriculum has recorded human approval.
- Uncertain cases enter review queue and are not described as settled fact.
- No known illegal moves or critical factual coaching errors at release.
- Coach output conforms to schema, cites supplied evidence, distinguishes plan/move, and labels uncertainty.
- Maia benchmarking is documented before any decision to modify the reported implementation.

### Learning outcome

- Personal experiment protocol, baseline, intervention period and held-out assessment are pre-registered.
- Primary score is computed on unseen positions without hints and with a fixed rubric.
- Pilot has 20–30 players and a conventional-training comparison, with consent, attrition and limitations documented.
- Pricing remains out of scope until external validation.

## 6.4 Test strategy

- Unit: PGN/FEN parsing, legal move validation, feature extraction, rubric scoring, mastery evidence weighting, dedupe and quota arithmetic.
- Contract: API schemas, auth ownership, engine result versioning, provider adapters and coaching JSON schema.
- Integration: import → analysis → exercise → attempt → review → mastery → next workout.
- Property/fuzz: malformed PGNs/FENs, arbitrary legal move sequences, duplicate syncs, engine timeouts and malformed model outputs.
- Quality eval: curated expert-adjudicated fixture set, model prompt regression suite, engine disagreement queue, audit sampling and false intervention rate.
- UX: daily workout, low-bandwidth/network retry and mobile exercise responsiveness.
- Reliability/cost: queue retry, cache hit behavior, budget/quotas, fallback and deletion propagation.

## 6.5 Personal experiment and pilot outline

Personal experiment: establish baseline on unseen positions; define an intervention period without selecting the outcome after observing results; repeat with a separate unseen set or equivalent balanced forms; record assistance exposure, attempts, time and game context. Prefer pre-registered rubric and blinded scoring. Treat one-person results as directional evidence.

External pilot: 20–30 players, compare Middlegame Lab with conventional training. Define allocation, duration, comparable exposure, baseline/endline unseen-position forms and analysis before enrollment. Record adherence and attrition; report uncertainty and potential confounds. Keep participation free. Do not make broad efficacy claims from a small pilot.
