# 8. Repository gap analysis against the Middlegame Lab specification

**Reviewed:** 24 November 2026  
**Repository:** [kirru261990/ai-chess-generator-coach](https://github.com/kirru261990/ai-chess-generator-coach)  
**Snapshot reviewed:** `main` checkout at `9e8824f2f94a1a2f8aff589c89417f443e7dd9b4` (2026-11-17).  
**Method:** read-only inspection of source, tests, product docs, handoff, decisions and evaluation reports. No tests were run and no repository files were changed.

## Executive summary

The repository already contains a substantial chess coach and a real, narrow learning loop: Stockfish play, a Maia-3 opponent, Chess.com game sync, engine-backed mistake analysis, assisted practice, held-out baseline/delayed tests, progress reporting, drill-bank tooling, and a verified coach. Several foundations in the Middlegame Lab specification therefore exist.

The main gap is product scope and integration. The repository is currently an **AI Chess Coach focused on tactical mistake reduction and conversion**, not the six-module, TRACE-based personalised middlegame course described by the new specification. Its “Today” control chooses a next action; it is not yet a daily mixed-format workout. Its drill bank is an offline-built, finite snapshot from public Lichess games; it is not quota-controlled on-demand generation from a player’s own games, and there is no uncertain-case review queue. Multi-user accounts, Lichess account sync, PGN upload, and a controlled external pilot are also absent.

**Status labels:** **Built** means source/docs show an implemented feature. **Partial** means a narrower or adjacent version exists. **Missing** means no implementation was found in the inspected snapshot. **Unclear** means code or documentation does not establish the requirement. These labels describe repository evidence, not deployed availability or runtime health.

## What exists and what remains

| New specification area | Status | Repository evidence and comparison |
|---|---|---|
| Existing game experience | **Built; version differs** | Web and MCP code support Stockfish and **Maia-3**. The repository’s README and older product text still say Maia-2 planned, so those docs are stale against implementation. The prior conversation’s “Stockfish or MAIA already built” is corroborated, with Maia-3 as the current code path. |
| Desktop web and responsive play | **Partial** | Web app is the primary product. Responsive rules are present in the UI, but the full proposed mobile-friendly learning journey is not implemented as a cohesive experience. |
| Chess.com game import and analysis | **Built** | Chess.com sync, batch engine analysis, post-game review, baseline rates, and real-game analysis exist. Current sync is implemented as an operator-configured account workflow, not a multi-user account integration. |
| Lichess personal-game sync and PGN upload | **Missing** | Product and handoff docs explicitly list these as not built. Lichess public games are used as a source for an offline drill bank; that is different from syncing a learner’s own Lichess games. |
| Diagnostic or starting assessment | **Partial** | Baseline assessments exist for two primary mistake types (M1 hanging own piece and M2 missed free piece), with held-out positions and no assistance. This is a narrow tactical diagnostic, not a broad middlegame diagnostic across six skills. |
| Daily workout first; library and progress | **Partial** | A “Today” strip selects a next action from the assessment/practice state. A separate Drill cycles page and Progress page exist. The Today strip is not a scheduled 10–15 minute workout combining all four learning formats. |
| Six foundational middlegame modules | **Missing** | Current product scope is conversion and repeated tactical mistakes. No six-module curriculum, skill dependency map, or full middlegame decision framework was found. |
| TRACE learning journey (learn, identify, execute, review) | **Partial** | Baseline and practice include recognition, move execution, engine-backed feedback, hints/retry and summary. That covers parts of identify/execute/review, but there is no integrated concept-learning stage or single journey spanning all four formats. |
| Personalised practice from player’s own games | **Built, narrow** | Imported-game positions are analysed, partitioned into practice/held-out pools, and used for M1/M2 replay. Selection is organized around validated mistake types, not all proposed strategic skills. |
| Public-game drill generation | **Partial** | `drillbank` scans public Lichess games offline and uses versioned detectors plus Stockfish evidence. It is a batch bank builder, not live/on-demand generation. Drill cycles replay a fixed set (documented as 50); the source ADR says serving this bank in Practice was a later step. |
| Unlimited library with generation quotas and fallback | **Missing** | No on-demand generation service, per-user generation quota ledger, verified fallback policy, or generation cost/queue metrics were found. An LLM monthly USD spend guard exists for coaching calls; that does not satisfy exercise-generation quotas. |
| Automated exercise validation | **Partial** | Engine/detector verification, legality checks and drill-builder logic exist. However, the repository’s drill-bank ADR records a sample hand-check and says drills are “engine-verified,” not all human-approved. There is no complete proposed publish gate covering duplicate leakage, explanation grounding, uncertain status and review routing. |
| Initial human approval and uncertain-case queue | **Partial / Missing** | Some manual hand-check/evaluation workflows exist. No operational review queue for uncertain generated exercises was found, and no approval state tied to curriculum publication. |
| Deterministic analysis + Stockfish + constrained AI | **Partial** | Deterministic detectors and Stockfish underpin chess facts; the coach LLM drafts explanations that a verifier checks. This is strong grounding for tactical claims, but not yet a strategic interpretation layer for the proposed six-module curriculum. |
| Transparent mastery and adaptive skill model | **Partial** | The assessment and Progress screens distinguish assisted practice from unassisted tests and show scores/random-guess baselines. This is not a per-skill transparent mastery model with confidence/evidence and adaptive cross-module scheduling. |
| Engine analysis reuse and cache | **Partial** | Backend Stockfish analysis, engine configuration provenance and cached analysis exist. A browser-analysis reuse path plus deeper backend worker orchestration as specified was not found. |
| Initial, incremental and manual game analysis | **Partial** | Historical Chess.com game sync and analysis workflows exist. The repository docs describe manual operator-run sync; no scheduled daily incremental sync and user-facing manual refresh for connected accounts was found. |
| Structured coach + optional AI follow-ups | **Partial** | “Why?” and review coaching use a verifier and budget fallback. LLM wording for practice feedback is explicitly listed as not yet implemented in `HANDOFF.md`; there is no general grounded follow-up API attached to the proposed learning journey. |
| Targeted sparring with adaptive interventions | **Partial** | Play/Practice against Stockfish or Maia-3 exists, with Practice-only assistance, hints, undo and threat feedback. The requested short targeted sparring intervention policy (major opportunity, optional retry, final review, then optional full game) is not implemented as a distinct adaptive workflow. |
| Human-like opponent benchmark | **Partial; meaningful work exists** | A Maia-3 band-check evaluation exists, including real-player positions at 900-or-lower and move-loss/match measures. It provides evidence for an opponent benchmark, but the sample/rating coverage and product-level acceptance against the full 600–1200 target still need review. |
| Data model and APIs | **Partial; strong base** | SQLite schema v11 includes engine configuration/cache, games, positions, practice attempts, held-out assessments, delayed tests and real-game statistics. FastAPI learning endpoints exist. It is a single-user/local model, not the proposed multi-user curriculum, generated-exercise, approval/review-queue and quota schema/API. |
| Privacy, user accounts and multi-user separation | **Missing** | Repository documents say sign-in and per-user data do not exist. The current schema’s `user` fields do not amount to authenticated multi-user support. |
| Learning-effectiveness evidence | **Partial** | A personal baseline, unassisted starting tests, delayed tests and real-game rates are present. Repository docs caution that short five-position tests show direction, not proof. The new unseen-position primary metric and pre-registered personal experiment are not yet evidenced as completed. |
| Controlled 20–30 player pilot | **Missing** | No external controlled pilot results or pilot system were found. The new spec correctly treats this as a later, free validation phase. |
| Infrastructure budget | **Partial / needs decision** | Existing coach model spend is tracked in USD with a monthly budget guard (default documented as $10). It is separate from the new ₹1,500–3,000 incremental infrastructure target and does not yet account for generation quotas or a combined budget dashboard. |
| Acceptance tests and evaluation sets | **Partial to strong foundation** | The repository has extensive chess, API, coach, drill and detector tests plus frozen E1/E2 and detector evaluation sets. The new assessment needs tests for six-module TRACE sessions, exercise-generation quotas/fallback, review queue, strategic uncertainty and the unseen-position primary outcome. |

## Evidence notes and documentation conflicts

1. The reviewed commit is dated 17 November 2026; the report is a snapshot and may not include later changes.
2. `HANDOFF.md` contains older “current state” details (for example, schema v9 and Step 4b described as next) alongside later log entries. Source code reports schema v11, and `backend/app/api/coach.py` exposes `/coach/progress/realgame`. Prefer current implementation and migration history over stale handoff summaries.
3. `README.md` and `PRODUCT.md` describe Maia-2 as planned, while the code has a Maia-3 engine adapter, opponent selection and band-check evaluation. Update product/setup docs so users and future agents see one current statement.
4. `docs/decisions/0017-drill-library.md` explicitly distinguishes offline, engine-verified drills and hand-check status. Do not infer human approval of the whole bank from its sample checks.
5. The clone did not contain private `data/` or `.env`. This review does not verify local games, installed Maia model availability, deployments, runtime behavior, or actual user outcomes.

## Recommended next build sequence

1. **Resolve product and docs alignment.** Keep the new Middlegame Lab spec as the intended direction, reconcile it with the repository’s conversion-rate/tactical-mistake focus, and update Maia-3/product/handoff statements after the owner chooses the canonical positioning.
2. **Build one manual, verified TRACE slice.** Add one curriculum concept and one complete learn → identify → execute → review session using curated positions. Record plan and move scores separately. This tests the new pedagogy before adding generation complexity.
3. **Create the six-module skill/rubric model and unseen assessment.** Reuse held-out position protections and current assessment APIs, but expand from M1/M2 mistake categories to the proposed foundational skills. Freeze a genuinely unseen evaluation set before adaptive scheduling.
4. **Unify Today into a 10–15 minute workout.** Keep existing assessment, Drill cycles and Progress capabilities available, but make the home action assemble all four formats and select reinforcement from transparent skill evidence.
5. **Add generation governance before scale.** Extend the offline builder into bounded on-demand generation from owned/imported games, then add idempotency, quota accounting, verified fallback, duplicate checks, approval state, and uncertain-case review. Do not remove the current safe curated/bank fallback until the new path is proven.
6. **Complete source and sync coverage.** Add PGN import and personal Lichess sync; then implement initial history, incremental sync and manual refresh while keeping provider data and consent scoped per user.
7. **Add multi-user ownership before an external pilot.** Replace the local single-user assumption with authenticated ownership and deletion boundaries; do not expose private game-derived exercises across users.
8. **Run the personal experiment, then the free 20–30 player pilot.** Pre-register the unseen-position rubric and comparison protocol. Keep pricing out until external validation.

## Repository evidence links

Links are pinned to the reviewed commit for stable references.

- [README product status and existing capabilities](https://github.com/kirru261990/ai-chess-generator-coach/blob/9e8824f2f94a1a2f8aff589c89417f443e7dd9b4/README.md)
- [Current product direction](https://github.com/kirru261990/ai-chess-generator-coach/blob/9e8824f2f94a1a2f8aff589c89417f443e7dd9b4/PRODUCT.md)
- [Handoff status and known missing work](https://github.com/kirru261990/ai-chess-generator-coach/blob/9e8824f2f94a1a2f8aff589c89417f443e7dd9b4/HANDOFF.md)
- [Learning API routes](https://github.com/kirru261990/ai-chess-generator-coach/blob/9e8824f2f94a1a2f8aff589c89417f443e7dd9b4/backend/app/api/coach.py)
- [SQLite schema v11](https://github.com/kirru261990/ai-chess-generator-coach/blob/9e8824f2f94a1a2f8aff589c89417f443e7dd9b4/backend/app/db/schema.py)
- [Offline Lichess drill-bank builder](https://github.com/kirru261990/ai-chess-generator-coach/blob/9e8824f2f94a1a2f8aff589c89417f443e7dd9b4/backend/app/learner/drillbank.py)
- [Drill library decision and hand-check limits](https://github.com/kirru261990/ai-chess-generator-coach/blob/9e8824f2f94a1a2f8aff589c89417f443e7dd9b4/docs/decisions/0017-drill-library.md)
- [Maia-3 opponent implementation](https://github.com/kirru261990/ai-chess-generator-coach/blob/9e8824f2f94a1a2f8aff589c89417f443e7dd9b4/backend/app/engine/maia.py)
- [Maia band-check report](https://github.com/kirru261990/ai-chess-generator-coach/blob/9e8824f2f94a1a2f8aff589c89417f443e7dd9b4/evals/reports/maia_band_check_2026-11-08.json)
- [Today/home navigation](https://github.com/kirru261990/ai-chess-generator-coach/blob/9e8824f2f94a1a2f8aff589c89417f443e7dd9b4/web/src/Shell.tsx)
