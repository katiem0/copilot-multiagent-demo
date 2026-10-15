# Capacity-aware waitlist ticket

Gatherly needs a small waitlist experience for events that have reached
capacity. This ticket is the shared source of truth for the end-to-end
orchestration workflow.

## User outcome

A visitor can recognize that an event is full, join its waitlist, and receive a
clear confirmation without changing registration for events that still have
space.

## Acceptance criteria

- Add one synthetic event with `capacity` equal to `registered` so the waitlist
  path is visible in the default app.
- A full event card shows **Event full** and a **Join waitlist** action instead
  of a negative or zero spot count.
- Events with space retain their existing spot count and **Save my spot**
  action.
- **Join waitlist** opens an accessible dialog that identifies the event and
  collects a required name and email address.
- Invalid or incomplete waitlist submissions do not reach the submission
  callback and provide announced, field-associated feedback.
- A successful submission stores only the event ID, name, and email address in
  application state. It does not request seats or marketing consent.
- The application does not log waitlist personal data or repeat the submitted
  name or email address in the confirmation.
- The confirmation identifies the event and can be dismissed.
- Behavior-focused tests cover the full-event action, invalid submission, and
  successful waitlist completion.
- Focused tests, the full test suite, lint, and build pass.

## Scope

The smallest expected change surface is:

- `src/App.tsx`
- `src/App.css`
- `src/types.ts`
- `src/data/events.ts`
- `src/components/EventCard.tsx`
- a focused waitlist component and test files under `src/components/`

Directly related files may be added when the repository shows they are needed.

## Out of scope

- A backend, email delivery, authentication, or persistence.
- Queue position, capacity changes, and duplicate detection.
- Repairing intentional teaching issues in the existing registration flow.
- A design-system or state-management dependency.

## Evidence contract

The final decision must cite:

- the changed files,
- the acceptance criteria exercised by tests,
- exact test, lint, and build outcomes,
- remaining browser or backend behavior that was not verified.
