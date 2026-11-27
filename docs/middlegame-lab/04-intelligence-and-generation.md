# 4. Intelligence and exercise generation

## 4.1 Analysis stack

Use a modular pipeline combining deterministic features, Stockfish and constrained AI interpretation. Reuse browser analysis when it is available and sufficiently described; route deeper work to backend workers. Cache both results with engine/version/settings/depth and source provenance. Stockfish is a tool for candidate quality and tactical verification, not a complete model of human plans or pedagogy.

A position analysis record should include legal status, side to move, material, king safety indicators, threats, forcing candidates, best-line candidates with engine metadata, evaluation before/after, tactical swing, phase/structure features and confidence. Keep raw engine output separate from pedagogical interpretation.

## 4.2 Candidate exercise generation

1. **Ingest and normalize:** parse a real game, validate moves, identify middlegame plies and preserve source/user privacy.
2. **Select moments:** find decision points: blunders, missed tactics, plan changes, conversion/defence choices and representative quiet positions. Avoid only selecting engine blunders.
3. **Analyse:** obtain legal move set and engine candidates; compare played move and plausible alternatives at controlled settings; optionally query deeper backend analysis.
4. **Classify:** deterministic features label skill/motif candidates; attach uncertainty and source context.
5. **Construct exercise:** create one of learn/identify/execute/review with a task, expected answer/rubric, acceptable alternatives, explanation evidence and difficulty estimate.
6. **Verify:** run all automated checks in §4.3. Reject illegal or internally inconsistent items; route ambiguous material to review.
7. **Approve:** initial curriculum requires human approval. Generated user-specific items can be served only if automated checks pass and policy permits; uncertain cases enter review queue and do not appear as definitive claims.
8. **Publish/cache:** deduplicate, version, set freshness and provenance, and enforce user/service quota before expensive generation.
9. **Audit:** sample ongoing quality, track reports and false-positive/false-negative rates; revise validators/rubrics.

## 4.3 Automated validation gates

Every exercise must pass:

- FEN parses; position is legal; side to move and game history are consistent.
- Every proposed move is legal; every displayed variation replays legally from its position.
- Re-analysis confirms the claimed tactical fact and no material line contradiction at configured minimum settings.
- Answer key, rubric and explanation refer to the same position and side.
- Accepted alternatives and tolerance are explicit; engine-best is not equated automatically with only correct answer.
- Position is not duplicate or near-duplicate of a recent item or held-out assessment.
- All required data/provenance exists; no private opponent data is exposed unnecessarily.
- Explanation has evidence references and a strategic uncertainty label where evaluations/plans are close or unstable.

Critical validation failure blocks publication. Uncertain strategic labels or unstable engine disagreement route to human review, with a safe fallback shown meanwhile.

## 4.4 Quality score and review routing

Store separate checks rather than a single opaque score: legality, tactical certainty, answer robustness, explanation grounding, pedagogical clarity, duplication and provenance. Human review is mandatory for initial curriculum and for uncertain/flagged cases. Review outcomes feed audits but do not silently rewrite prior attempts. Maintain adjudication examples.

## 4.5 Quota-controlled “unlimited” generation

No fixed library-size cap. Generation remains bounded by per-user and global quotas, concurrency, latency and monthly incremental infrastructure budget of ₹1,500–3,000. Prefer cached/published relevant items, then low-cost deterministic/batched analysis, then deeper worker/LLM work. Quota exhaustion must not dead-end a workout: serve a verified cached exercise or a curriculum fallback, clearly state that a fresh item was unavailable, and queue generation for later. Do not weaken validation to satisfy demand. Expose operational metrics for cost per accepted exercise, cache hit rate, queue time, rejection rate and quota fallback frequency.

## 4.6 Adaptive skill model (initial algorithm)

For each skill and attempt, compute separate rubric outcomes for plan and move quality. Store assistance level and familiarity. Example initial evidence weight:

`w = recency_weight × independence_weight × novelty_weight × validation_weight`

Where each multiplier is bounded and versioned; assisted attempts carry reduced weight, duplicates/familiar positions are excluded from unseen assessment, and invalid items carry zero weight. Mastery can be shown as a weighted mean of recent rubric scores with an evidence count/confidence band. Do not imply statistical certainty. Use transparent rules first; compare against pilot outcomes before considering an advanced model.

## 4.7 Maia benchmark gate

The user reports an existing MAIA implementation; repository details and version are unverified. Benchmark it against target-rated human games before changing it. Define dataset provenance and rating/time-control strata; compare move distributions or decision quality with suitable metrics, check for illegal outputs/latency, and have a chess reviewer interpret results. Document model/version and uncertainty. Do not claim human likeness from anecdotal tests alone.
