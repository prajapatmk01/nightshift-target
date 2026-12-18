# linkcheck

A small Markdown link checker. It scans `.md` files, extracts links, checks that
local paths exist and that URLs respond, and prints a report.

This is the **target repo** for the Night Shift crew. It intentionally contains
ordinary code-quality issues for the agents to find and fix.

## Usage

```
node src/cli.js <dir> [--format text|markdown] [--offline]
```

Exit code is 1 if any link is broken, 0 otherwise.

## Develop

```
npm test
npm run coverage
```

See CONTRIBUTING.md for what counts as a safe change.
