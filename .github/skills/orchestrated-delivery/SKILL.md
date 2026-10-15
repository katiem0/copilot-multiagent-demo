---
name: orchestrated-delivery
description: Deliver a bounded Gatherly feature through explicit context contracts, delegated tool use, parallel quality review, a capped repair loop, and evidence-based completion. Use for the waitlist demo or similar cross-cutting feature work.
---

# Orchestrated delivery

Use this playbook when one feature has dependent implementation steps and
independent quality perspectives.

## Context contract

Maintain a compact ledger with six fields:

1. **Goal:** one immutable outcome.
2. **Acceptance criteria:** observable behaviors.
3. **Scope:** allowed and excluded files or systems.
4. **Decisions:** resolved choices with their evidence.
5. **Open questions:** unknowns that could change implementation.
6. **Verification:** commands and expected signals.

Workers do not inherit the coordinator's conversation. Put every required
field in each delegation and omit unrelated history.

## Procedure

1. Read repository instructions and the feature ticket.
2. Route work by dependency:
   - run independent discovery in parallel,
   - fan in the evidence before implementation,
   - run implementation as a dependent handoff,
   - run independent quality reviews in parallel,
   - repair only verified in-scope blockers.
3. Give each worker the fewest tools needed:
   - research and review: read and search,
   - implementation: read, search, edit, and execute,
   - final decision: coordinator.
4. Require a structured return from every worker.
5. Update the ledger after each fan-in. Record decisions, not full transcripts.
6. Allow one repair loop. If the same failure remains, stop with evidence.
7. Run focused tests, then tests, lint, and build.

## Handoff contract

Every delegation includes:

- objective,
- required inputs and relevant paths,
- constraints and allowed actions,
- expected return shape,
- objective stop condition.

## Tool-call discipline

Treat every tool or function call as an interface:

- use a specific operation,
- pass the smallest valid input,
- inspect the result before the next call,
- surface errors rather than converting them into success,
- preserve command output as completion evidence.

## Completion

Finish only when observable acceptance criteria and required verification pass.
Return the orchestration trace, final ledger, evidence, decision, and remaining
risk. Do not equate worker completion with feature completion.
