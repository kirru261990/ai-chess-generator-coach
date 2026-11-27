# 0024 · Middlegame Lab specification pack: adopted as the proposed direction, not yet as decisions (2026-11-27)

Status: **proposed.** The owner uploaded the pack and asked for it to be brought into the repo with an ADR (2026-11-27). The owner has not yet chosen which of the conflicts below to resolve in its favour, so ADR 0019 stays in force until they do. Each "Owner decides" row becomes accepted only when the owner says so; record the date here.

## What was added

`docs/middlegame-lab/` holds the pack verbatim (README plus documents 01 to 08). Documents 01 to 07 were written without access to this repository (their own README says so); document 08 is a gap analysis against `main` at `9e8824f` (2026-11-17), which is still the tip of `main` on 2026-11-27. The pack is a product proposal, not a description of what exists: read document 08 and this ADR before quoting it as a plan.

## How it relates to what we have

The pack keeps most of this repo's rules and restates several of them in its own words: engine and rules own chess facts (05 §5.6, AGENTS rule 1), every claim verified with a fallback (04 §4.3, 05 §5.5, rule 2), assisted attempts kept apart from unassisted evidence (02 §2.5, rule 4, ADR 0005), held-out unseen positions for assessment (02 §2.7, ADR 0006), versioned prompts and algorithms (03 §3.3, rule 6), and a Maia benchmark before changing the opponent (04 §4.7, already done once for Maia-3, ADR 0012 and `evals/reports/maia_band_check_2026-11-08.json`).

It widens the product from ADR 0019's **tactics and conversion** focus to a **six-module middlegame course** built around a TRACE loop (learn, identify, execute, review) with a daily 10 to 15 minute workout, quota-controlled exercise generation and a human review queue.

## Conflicts with accepted decisions (owner decides)

| # | Pack says | Repo says now | Why it matters |
|---|---|---|---|
| C1 | Audience 600 to 1200 (01 §1.2) | 500 to 1600, rapid (ADR 0019 d1); the owner is about 570 | The owner sits below the pack's band. Maia-3 is accepted for 500..2000 (ADR 0012), so either range is playable. |
| C2 | Primary metric: unassisted decision quality on unseen middlegame positions, plan and move scored separately (01 §1.6, 06 §6.1) | Headline: conversion rate; diagnosis: M1 / M2 / M3 rates with denominators (ADR 0019 d2, ADR 0006) | Both can coexist, but only one is the headline. "Decision quality" needs a rubric that a detector or engine can score; otherwise it breaks rule 2. |
| C3 | Modules 3 to 5 (activity, pawn structure, plan choice) are taught and scored (02 §2.2) | Layer 2 (conversion habits) is "a later hypothesis, not in the first test, because no detector can verify it" (ADR 0019 d3) | No detector here can verify a plan or a structural claim. Either these modules ship with human-approved, fixed rubrics and an uncertainty label (the pack's 04 §4.3 route), or they wait for detectors. LLM-scored plans would break rule 1. |
| C4 | Build the learning loop first; a personal experiment, then a 20 to 30 player pilot (01 §1.6, 07) | Validate demand first with a no-account conversion / loss-map report for 15 testers, pre-registered go / change-course bar (ADR 0019 d5, d8) | Order of work. The pack's personal experiment fits the owner; ADR 0019's test asks a different question (do strangers come back). |
| C5 | "Unlimited" on-demand generation from the player's own games, under quotas, with a verified fallback (01 §1.5, 04 §4.5) | Finite offline drill bank (ADR 0017), generated drills enter only after a hand-check gate of 18 of 20 (ADR 0019 d9) | The pack's per-item automated gate is weaker than a hand-check unless its review queue is staffed. A quota ledger and fallback do not exist yet. |
| C6 | Infrastructure budget ₹1,500 to 3,000 per month, plus generation quotas (04 §4.5, 07) | One USD budget for coach model calls, `MONTHLY_BUDGET_USD`, default 10 | Needs one combined budget in one currency, and a statement of what it covers (Render, model calls, generation). |
| C7 | Multi-user accounts, per-user ownership and deletion before a pilot (03 §3.3, 07 slice 3 and 6) | One owner, no sign-in (ADR 0023 limits; HANDOFF) | A large change to the schema (v11) and to every route; it needs its own ADR before any code. |
| C8 | Free-text reasoning from the learner, optional (02 §2.4) | Guided taps and moves only | Scoring free text needs a model judge; per rule 1 it may only be recorded or worded, never counted, unless a later ADR defines an evaluated judge. |
| C9 | Its own new relational schema and `/learning/*` routes (03 §3.3, §3.4) | SQLite schema v11 and `/coach/*` routes (ADR 0006) | Map the pack's entities onto the existing tables; do not create a parallel store. |

## Points the pack leaves to the repo, settled here

These follow from existing rules and need no owner decision:

1. **Stack stays.** FastAPI, `python-chess`, SQLite (ADR 0006), React. The pack's README says not to presume a stack; we do not change ours for it.
2. **Rule 1 applies to the pack's coach prompts** (05 §5.3, §5.4). The coach may word verified facts and fill the pack's JSON schema, but `plan_assessment.band`, `move_assessment.band` and `confidence` come from the server's rubric or engine, never from the model. A prompt version for these modes is a new versioned prompt, like `why_v2`.
3. **Rule 3 applies to mastery** (02 §2.6, 04 §4.6). Any mastery band is shown with its evidence count and the count of positions behind it.
4. **Pack terms in the glossary** once accepted: TRACE, module, skill, workout, review queue. Not added yet.
5. **Maia-3, not "MAIA".** The pack's "user-reported MAIA" is Maia-3 (ADR 0012). The stale "Maia-2 planned" lines were corrected in `README.md`, `AGENTS.md`, `PRODUCT.md` and `HANDOFF.md` with this ADR (document 08, evidence note 3). `docs/spec.md` is the older versioned spec and is left as written.

## Suggested next step (not decided)

Document 08's sequence starts with this alignment and then one manual, human-approved TRACE exercise end to end (pack 07, slice 1). That slice touches none of C4 to C9 if it reuses the existing assessment and practice tables and a module 1 or 2 position whose answer a detector already verifies (a hanging piece or a missed free piece). It would test the TRACE format without settling C2 and C3 first.

## Reversal

Docs only. Deleting `docs/middlegame-lab/` and this ADR restores the previous state; the Maia wording fixes stand on their own.
