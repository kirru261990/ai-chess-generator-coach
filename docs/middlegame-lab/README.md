# Middlegame Lab — Codex Specification Pack

**Status:** Product and technical proposal based on the five Problem Forge discovery rounds. This is a specification, not a claim that the proposed modules exist in the repository.

## Evidence labels

- **User-reported existing:** The user says the current website already supports playing against Stockfish or MAIA. This has not been independently verified in source code.
- **Verified in this workspace:** None. The available workspace contains no application source to inspect.
- **Proposed:** Requirements and designs derived from discovery decisions; implementation details must be mapped to the real repository before coding.
- **Open implementation detail:** Must be resolved after repository inspection or a focused product decision; do not assume a framework, database, provider contract, or exact rating calibration.

## Documents

1. [Product requirements](01-product-requirements.md) — audience, outcomes, scope, journey, constraints and launch bar.
2. [Learning framework](02-learning-framework.md) — TRACE method, six modules, exercise journey and transparent mastery.
3. [Architecture and data model](03-architecture-and-data-model.md) — modular boundaries, proposed relational schema, APIs, sync and caching.
4. [Intelligence and generation](04-intelligence-and-generation.md) — analysis features, exercise generation, verification, quotas and fallback.
5. [Coaching and prompts](05-coaching-and-prompts.md) — coaching modes, safety/grounding rules and prompt templates.
6. [Evaluation and acceptance](06-evaluation-and-acceptance.md) — fixtures, quality checks, metrics, tests and pilot protocol.
7. [Vertical-slice plan](07-vertical-slice-plan.md) — staged delivery with usable outcomes and gates.
8. [Repository gap analysis](08-repository-gap-analysis.md) — comparison against the linked GitHub snapshot, evidence labels, current gaps and recommended build sequence.

## Reading and implementation order

Read this index, then 01–07. Before implementation, inspect the actual application repository and create a repository map. Preserve existing Stockfish/MAIA game functionality unless inspection and an explicit product change indicate otherwise. Implement one end-to-end vertical slice at a time. The user specified no fixed deadline; depth and quality take priority.

## Source of product decisions

The requirements consolidate the user’s five discovery rounds in the conversation titled “Research chess trainer market.” Round 5 adds the requirement that “unlimited” means no fixed library cap, with quota-controlled generation and verified fallback, and requires initial human approval plus an uncertain-case review queue.
