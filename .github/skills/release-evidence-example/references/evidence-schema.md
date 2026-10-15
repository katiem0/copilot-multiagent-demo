# Validation evidence schema

The collector writes one JSON object with this shape:

```json
{
  "schemaVersion": 1,
  "generatedAt": "2026-01-01T00:00:00.000Z",
  "repository": "synthetic-repository-name",
  "outputPath": "tmp/release-evidence.json",
  "success": true,
  "checks": [
    {
      "name": "test",
      "command": "npm run test",
      "startedAt": "2026-01-01T00:00:00.000Z",
      "durationMs": 1250,
      "exitCode": 0,
      "success": true,
      "errorCode": null
    }
  ]
}
```

## Interpretation

- `schemaVersion` identifies this contract version.
- `success` is true only when every required check succeeds.
- `exitCode` is the child process exit code. It can be `null` when the process
  could not start.
- `errorCode` contains a process-start error code or `null`.
- `checks` always follows the order test, lint, build.

An evidence file can exist when `success` is false. File creation proves only
that the collector completed its reporting step.

## Data minimization

The collector deliberately excludes:

- standard output and standard error,
- environment variables,
- absolute repository and output paths,
- source code and diffs,
- names, email addresses, registration details, and other personal data.

The presenter should use obviously synthetic repository and fixture data when
showing an example evidence file.
