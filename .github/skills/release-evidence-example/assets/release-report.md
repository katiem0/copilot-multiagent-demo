# Release evidence report

## Decision

**Status:** `READY | NOT READY`

**Reason:** Summarize how the required evidence supports the decision.

## Verification

| Check | Command | Exit code | Duration | Result |
|---|---|---:|---:|---|
| Focused or full tests | `npm run test` | `<code>` | `<milliseconds>` | `PASS | FAIL` |
| Lint | `npm run lint` | `<code>` | `<milliseconds>` | `PASS | FAIL` |
| Production build | `npm run build` | `<code>` | `<milliseconds>` | `PASS | FAIL` |

## Evidence gaps

- List missing, failed, or unverified evidence.
- Write `None` only when every required signal is present.

## Remaining risk

- Describe risks not resolved by deterministic validation.
- Do not include names, email addresses, registration details, or captured
  command output.
