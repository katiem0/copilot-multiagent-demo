---
name: release-evidence-example
description: "Reference-only advanced skill example that demonstrates bundled scripts, references, and assets for deterministic release evidence. Do not invoke for normal repository work or demos."
user-invocable: false
disable-model-invocation: true
---

# Release evidence example

This invocation-disabled skill demonstrates how a larger skill can package
executable automation, detailed references, and reusable output templates.
Show its files when someone asks how a skill can extend beyond `SKILL.md`.

Do not use this example in the Gatherly demo workflow. The active delivery
workflow runs its validation commands directly.

## Bundled resources

- [Evidence collector](./scripts/collect-validation-evidence.mjs) runs the
  repository's fixed test, lint, and build scripts.
- [Evidence schema](./references/evidence-schema.md) defines the script's JSON
  output and privacy constraints.
- [Release report template](./assets/release-report.md) demonstrates a reusable
  final artifact.

Resources load only when the procedure references them. This keeps discovery
and the primary instructions compact.

## Example procedure

1. Confirm the repository uses the expected `test`, `lint`, and `build`
   package scripts.
2. Run the bundled collector from the repository root:

   ```bash
   node .github/skills/release-evidence-example/scripts/collect-validation-evidence.mjs \
     --output tmp/release-evidence.json
   ```

3. Inspect the exit status and the generated evidence using the
   [evidence schema](./references/evidence-schema.md).
4. Stop if any required check failed. Do not convert partial evidence into a
   release-ready result.
5. If all checks passed, render a decision using the
   [release report template](./assets/release-report.md).

## Safety boundaries

- Run only the three fixed package scripts in the bundled collector.
- Keep the output path inside the repository.
- Do not capture or write command output, environment variables, names, email
  addresses, registration details, or other personal data.
- Treat a nonzero script exit as failed validation even when an evidence file
  was written successfully.
