# Handoff contracts

Use these contracts to explain what crosses an agent boundary. They are
examples, not hidden shared memory.

## Shared context ledger

```text
GOAL
Add a capacity-aware waitlist without changing registration for open events.

ACCEPTANCE CRITERIA
Observable behaviors copied from the ticket, with stable IDs such as AC-1.

SCOPE
Allowed paths, explicit exclusions, and privacy constraints.

DECISIONS
Resolved choices and the evidence that supports each choice.

OPEN QUESTIONS
Unknowns that would change implementation; empty when work can proceed.

VERIFICATION
Focused test, full tests, lint, build, and any manual browser check.
```

## Discovery request

```text
Objective: find the smallest safe change surface for the waitlist ticket.
Inputs: ticket, repository instructions, named source paths.
Allowed actions: read and search only.
Return: relevant symbols, patterns to reuse, likely files, validation commands,
and blocking questions.
Stop: return the context packet; do not write implementation code.
```

## Implementation packet

```text
Objective: implement the accepted waitlist behavior.
Inputs: acceptance criteria, approved paths, synthesized decisions, and
validation command.
Allowed actions: read, search, edit, and execute within scope.
Return: changed files, criterion coverage, command outcomes, assumptions, and
unresolved risk.
Stop: focused tests pass or a blocking product decision is identified.
```

## Repair packet

```text
Objective: correct one verified blocker.
Inputs: blocker, evidence, affected acceptance criterion, relevant files, and
required regression test.
Allowed actions: scoped implementation and focused verification.
Return: correction, test evidence, and remaining risk.
Stop: the blocker is verified fixed; do not refactor adjacent code.
```

## Why this is memory

Repository instructions and the ticket are durable memory. The ledger is task
memory. A worker's prompt is scoped working context. Test and build output are
evidence. Full chat transcripts are intentionally not copied between workers:
the coordinator carries forward decisions, constraints, and unresolved risk.
