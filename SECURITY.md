# Security Policy

Report vulnerabilities privately by email to hello@automater.ai. Please do not open a public issue for security reports. Include the version or commit, your operating system, and reproduction steps.

## In scope

- Session text, secrets, or index contents leaving the local machine, or any unexpected network access — Automater™ Recall is strictly local-only by design.
- Excluded fields (thinking/reasoning traces, tool calls, tool results, or non-transcript auth slices) appearing in `index.db` or MCP/CLI output.
- Secret material matching our redaction rules surviving into `index.db` or rendered output.
- Packages or downloads impersonating Automater™ or Automater™ Recall.

## Out of scope

- Malware already running as the same local OS user with permission to read your home directory.
- Vulnerabilities in the operating system, Node.js, or upstream SQLite (report directly to those projects).
