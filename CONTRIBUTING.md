# Contributing

Rules for automated and human changes. A "safe change" means all of these:

- One SonarQube issue (or one closely related group) per pull request.
- `npm test` passes before and after the change.
- No change to public behaviour: CLI flags, output format and exit codes stay the same.
- No new dependencies.
- No edits to `sonar-project.properties` or the quality gate.
- Add or update a test when the change touches logic.
- Keep the diff small; if it needs more than about 60 changed lines, leave it for a person.

Do not touch `test/fixtures/`.
