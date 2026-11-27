# 3. Architecture and data model

## 3.1 Status and integration rule

No application repository code was available in this workspace. Consequently, framework, routes, auth, database, job queue and engine wiring are **unverified**. The boundaries below are proposed logical modules, not a mandated technology stack. First implementation task in the real project: inventory the app, map auth/data/engine integrations, and place these modules behind existing conventions. Keep the feature modular inside the existing website, with interfaces that permit later extraction.

**User-reported existing:** website play against Stockfish or MAIA. Preserve and verify that experience before modifying it. Benchmark the existing MAIA version against target-rated human games before deciding whether it needs improvement.

## 3.2 Logical modules

- **Experience/UI:** onboarding, daily workout, library, progress, exercise player, sparring review.
- **Learning domain:** curriculum, exercise contracts, attempt state, skill evidence and workout selection.
- **Game ingestion:** Chess.com/Lichess adapters, PGN parsing, idempotent sync, cursor and provenance.
- **Analysis orchestration:** browser analysis reuse when available, backend workers for deeper analysis, common result contract and cache.
- **Generation pipeline:** source positions, feature extraction, candidate selection, validation, approval/review, publish eligibility and quota enforcement.
- **Coaching:** deterministic feedback templates; constrained LLM explanation only when needed, grounded in validated evidence.
- **Operations:** review queue, audits, cost/latency metrics, feature flags and user data deletion.

## 3.3 Proposed relational schema

Types are illustrative; map to the actual datastore. Use stable IDs, timestamps, versioned algorithms/prompts and explicit provenance. Store sensitive imported data minimally and enforce per-user ownership.

| Entity | Principal fields and purpose |
|---|---|
| `users` | `id`, existing auth subject, settings, rating estimate/source, created/updated; do not duplicate auth secrets. |
| `game_accounts` | `id`, `user_id`, platform (`chesscom`/`lichess`), external account ID, consent/status, sync cursor, last sync. Unique `(user_id, platform, external_account_id)`. |
| `games` | `id`, `user_id`, source/platform, external game ID, PGN or normalized move record, played_at, result, time_control, player colors/ratings, import state. Unique source key for idempotency. |
| `positions` | `id`, FEN, normalized position hash, side to move, phase/features, source provenance; dedupe by hash plus ruleset/version. |
| `analysis_runs` | `id`, position/game reference, provider (`browser`, `stockfish`), engine/version, depth/time, settings, result JSON, status, cache key, created_at. |
| `curriculum_modules` | `id`, slug, title, sequence, objectives, prerequisites, version, publication status. |
| `skills` | `id`, module_id, slug, definition, rubric/version. |
| `exercises` | `id`, position_id, module/skill, format, prompt data, answer/rubric, source game/ply, difficulty, generation version, validation status, approval status, uncertainty, published_at. |
| `exercise_validation` | `id`, exercise_id, validator/version, pass/fail, checks JSON, reason, timestamp. |
| `attempts` | `id`, user_id, exercise_id, response/move, plan answer, correctness/quality dimensions, hints/retries, elapsed time, assistance level, familiarity flag, created_at. |
| `skill_evidence` | `id`, user_id, skill_id, attempt_id, plan score, move score, independence, weight, algorithm version. Append-only evidence. |
| `mastery_snapshots` | `id`, user_id, skill_id, score/band, confidence/evidence count, algorithm version, as_of. Rebuildable from evidence. |
| `workouts` | `id`, user_id, scheduled date, selection version, target duration, status. |
| `workout_items` | `id`, workout_id, exercise_id, ordering, completion state. |
| `review_queue` | `id`, exercise_id or analysis item, reason, severity, status, assignee, resolution, timestamps. |
| `generation_quotas` | `id`, user_id or plan, period, requested/used units, hard/soft limits, reset_at. Atomic accounting. |
| `audit_events` | `id`, actor, event type, entity ref, prompt/model/engine versions, decision metadata, timestamp. Avoid unnecessary raw personal text. |

## 3.4 API contracts (proposed; adapt to app conventions)

Use authenticated, user-scoped endpoints or equivalent server actions. Validate all input and output schemas. Never accept a client-provided “correct answer” as authoritative.

- `POST /learning/onboarding/import` — accepts platform connection or PGN upload; returns import/sync job ID.
- `POST /learning/sync/{platform}` — starts incremental sync; idempotent; returns status/cursor summary.
- `POST /learning/diagnostic/start` — returns diagnostic session and held-out eligible items.
- `GET /learning/home` — daily workout, progress summary and available fallback state.
- `POST /learning/workouts` — create/refresh workout using quota and selection policy.
- `GET /learning/exercises/{id}` — learner-safe exercise content; omit answer keys and hidden assessment metadata.
- `POST /learning/exercises/{id}/attempts` — submit response, optional plan/text, hints/retry context; server evaluates and records evidence.
- `POST /learning/sparring/{sessionId}/review` — final review request/state; preserve existing game API integration.
- `POST /learning/coaching/follow-up` — bounded question plus exercise ID; returns grounded response or fallback.
- `GET /learning/progress` — mastery bands, evidence and real-game report with uncertainty.
- Internal/admin: generation jobs, validation, review queue, cache invalidation, audit and quota management; never expose unrestricted generation to clients.

## 3.5 Sync, caching and deletion

Perform initial historical analysis, daily incremental sync and user-triggered manual refresh. Record source cursors and idempotency keys. Respect provider policies and configurable rate limits; recheck current API terms at implementation. Browser analysis may be reused only when provenance, engine/settings and position match; backend workers handle deeper analysis. Cache both by position plus engine/version/settings. Do not treat analysis from different depth/settings as interchangeable. Provide retry, partial-failure reporting and deletion propagation for imported data and derived records according to product policy.
