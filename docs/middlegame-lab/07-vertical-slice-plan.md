# 7. Vertical-slice implementation plan

No fixed deadline was selected. Deliver in order, with each slice producing a usable learning capability. Before Slice 1, inspect the actual repository and identify its framework, auth, persistence, deployment, current game/Stockfish/MAIA contracts and existing tests. Preserve existing behavior; adapt names and interfaces to project conventions.

## Slice 0 — Repository discovery and baseline

**Outcome:** implementation map and baseline behavior documented. Inventory routes/components, data model, engine integration, game persistence, auth, deployment and current test/evaluation setup. Verify what “play Stockfish or MAIA” currently means, including model/version and UX. No new training feature is assumed present.

**Gate:** proposed modules mapped to existing boundaries; risks and migration needs recorded; no regressions in existing play flow.

## Slice 1 — One verified exercise end to end

**Outcome:** a player can open one human-approved middlegame exercise, answer, and receive structured review. Start with a manually curated position, legal move validation, plan/move rubrics and deterministic feedback. Instrument attempt and assistance.

**Gate:** legality, answer consistency, responsive exercise flow, no critical coaching errors.

## Slice 2 — TRACE workout and transparent progress

**Outcome:** daily workout combines learn/identify/execute/review and saves append-only skill evidence. Add six module shells/objectives and transparent mastery bands. Use curated exercises and safe fallback.

**Gate:** full session works in 10–15 minutes; assisted and unassisted attempts are distinguished; progress traceable to evidence.

## Slice 3 — Personal game import and analysis

**Outcome:** import PGN and connect at least one platform adapter, then initial history analysis plus daily incremental/manual sync. Generate candidate positions from the user’s own games. Add privacy, provenance and dedupe.

**Gate:** idempotent sync, legal analysis, partial failures recover, source attribution visible, deletion behavior defined. Add the second Chess.com/Lichess integration by matching provider feasibility and terms.

## Slice 4 — Controlled generation and review

**Outcome:** on-demand generation from real games and curated sources with automated validation, human approval for initial curriculum, uncertain-case queue, quotas, caching and verified fallback. No fixed library cap.

**Gate:** validation cannot be bypassed by quota pressure; invalid/uncertain exercises remain unpublished; cost and rejection metrics visible.

## Slice 5 — Adaptive sparring and coaching

**Outcome:** targeted sparring uses existing game capability where verified; adaptive intervention, optional retry, final review and full-game continuation. Add structured templates, then constrained grounded AI follow-ups. Benchmark reported MAIA implementation against target-rated human games before any improvement work.

**Gate:** legal move references, intervention usefulness/false-positive audit, model fallback works, strategic uncertainty communicated.

## Slice 6 — Personal experiment and pilot readiness

**Outcome:** held-out unseen-position assessment, pre-registered personal experiment report, audit dashboards, cost controls and pilot-ready consent/data policy. Run personal experiment before 20–30 player controlled pilot. Keep pilot free.

**Gate:** primary metric computed reproducibly; no known illegal moves or critical factual coaching errors; human approval/review operations work; documented limitations and external pilot protocol.

## Later work

Only after evidence: advanced statistical learner model, broader curriculum, scaling/concurrency tuning, refined Maia or engine opponents, and pricing after external validation. Infrastructure incremental budget target is ₹1,500–3,000 per month; measure actual costs and adapt generation depth/cache policy without lowering quality thresholds.
