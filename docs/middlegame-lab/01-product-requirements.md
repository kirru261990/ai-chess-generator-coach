# 1. Product requirements

## 1.1 Evidence and scope

This specification is grounded in the five discovery rounds. **User-reported existing:** the current website already allows play against Stockfish or MAIA. This is not verified against repository code. **Verified in this workspace:** no application code or repository metadata was available to inspect. Everything below is a proposed requirement until mapped to the project.

Build Middlegame Lab into the existing website with modular boundaries that could later be separated. The first MVP should test whether the complete personalised learning loop improves the owner’s chess. It is not a fixed-date or monetisation launch.

## 1.2 Target and problem

Initial target: players around 600–1200 rating who know openings but struggle to convert the resulting middlegame, feel stuck at their current rating, and want structured improvement. The product teaches a repeatable decision process for varied positions, supporting tactics, blunder reduction and overall game performance.

## 1.3 Product promise

Connect a player’s own games to TRACE training and measurable improvement:

1. Import or sync games, or start with a diagnostic assessment.
2. Identify recurring decision weaknesses from real games and assessment positions.
3. Assign a focused 10–15 minute daily workout.
4. Teach, elicit a decision, let the learner execute, and review the result.
5. Reassess on unseen positions without assistance.
6. Show transparent mastery and real-game progress reports.

## 1.4 User journey and experience

- Onboarding: connect/import games when available; offer diagnostic assessment as an alternative. Explain data access and allow manual refresh.
- Home: daily workout first; expose training library and progress nearby.
- Session: combine all four learning modes—learn, identify, execute, review—into one coherent journey. Provide structured coach guidance first, then optional AI follow-up questions.
- Exercise response: begin with guided choices; allow optional free-text reasoning as confidence grows. Evaluate plan quality and move quality separately.
- Sparring: short targeted sparring by default. When a major learning opportunity occurs, intervene adaptively; offer retry and finish with a review. Allow optional full-game continuation against an engine. Preserve the reported existing Stockfish/MAIA game experience while integrating training around it.
- Return loop: daily workouts, meaningful mastery milestones and reports connecting training to real-game progress. Avoid claiming causality beyond what the evidence supports.
- Platform: desktop web first; mobile-friendly exercises and responsive architecture.
- Integrations: Chess.com and Lichess, subject to verified API permissions, rate limits and current terms during implementation.

## 1.5 Curriculum and content scale

Start with six foundational modules spanning complete middlegame decision-making (see 02). Generate from real games and on demand. “Unlimited” means no fixed library cap, not unlimited compute or uncontrolled publishing: apply per-user/service quotas, cost controls, validation, deduplication and a verified fallback exercise when generation is throttled or unavailable.

## 1.6 MVP success and validation

Primary metric: unassisted decision quality on unseen middlegame positions. Primary product hypothesis: the closed loop improves this score for the owner over a pre-registered personal experiment. Track supporting measures such as module mastery, exercise completion, blunder type frequency, plan/move quality and game outcomes; these are diagnostic, not substitutes for the primary metric.

First run a personal experiment. If promising, run a controlled external pilot with 20–30 players comparing Middlegame Lab with conventional training. Keep the pilot free; consider pricing only after external validation. No fixed deadline; prioritise depth and quality.

## 1.7 Explicit non-goals for the initial MVP

- Monetisation, public launch claims, or a large commercial acquisition programme.
- Replacing general chess play with a new full-game product.
- Autonomous LLM authorship of unverified curriculum or engine conclusions.
- Advanced statistical mastery models before transparent scoring is useful and validated.
- Presuming exact repository framework, storage, engine deployment, or auth provider.

## 1.8 Product principles and quality bar

Own the curriculum, skill model and coaching logic; reuse chess engines. Use deterministic features, Stockfish analysis and constrained AI interpretation. Prefer structured templates for common cases; use grounded AI for complex explanation. Clearly communicate strategic uncertainty. Release threshold: no known illegal moves and no critical factual coaching errors in shipped exercises/coaching. Every generated exercise must pass automated verification; initial curriculum needs human approval; uncertain cases go to a review queue. Maintain ongoing quality audits.
