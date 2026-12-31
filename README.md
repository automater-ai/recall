# Automater™ Recall

A free, MIT-licensed, 100% standalone, local-only MCP server and CLI that indexes and searches your past AI coding sessions across the Core 5 local agents:

- **Claude Code** (`~/.claude/projects`)
- **OpenAI Codex** (`~/.codex/sessions`, `archived_sessions`)
- **Gemini CLI** (`~/.gemini/tmp`)
- **Grok CLI** (`~/.grok/sessions`)
- **Grok Bot** (local transcript replicas)

Built in pure Rust with bundled SQLite FTS5 (`WAL` mode). Zero cloud calls, zero telemetry, zero commercial runtime dependencies, and zero Node native-module build issues.

## Quick start (MCP)

```json
{
  "mcpServers": {
    "automater-recall": {
      "command": "npx",
      "args": ["-y", "@automater-ai/recall"]
    }
  }
}
```

Or run the native Rust binary directly:

```bash
cargo install --path crates/automater-recall-bin
automater-recall            # runs MCP server over stdio
```

## CLI usage

```bash
automater-recall index                          # build or incrementally refresh index.db
automater-recall status                         # show session/message counts & index path
automater-recall search "ECONNREFUSED"          # full-text BM25 search with query relaxation
automater-recall search --provider gemini       # filter by provider
automater-recall get <session_id> --full        # read masked transcript (excerpt or full)
```

## Privacy & safety guarantees

- **Local-only, zero network crates:** `automater-local-index` and `automater-recall-bin` link no HTTP or networking crates at all.
- **Read-only on provider files:** Transcript sources are never modified, deleted, or locked.
- **Masking before persistence:** 16 secret detection rules (API keys, GitHub/GitLab/npm/PyPI/Slack/Stripe tokens, JWTs, private key blocks, basic-auth URLs) redact sensitive material *before* anything is written to `index.db`.
- **Private trace exclusion:** Thinking/reasoning blocks and tool call/result payloads are dropped during parsing.
- **Shared index with Automater™ Mini:** Both standalone Recall and Automater™ Mini share `~/.automater-recall/index.db` (`%LOCALAPPDATA%\automater-recall\index.db` on Windows) safely over SQLite WAL (`busy_timeout = 5000ms`).

## Configuration

Optional `config.json` in the index directory (`AUTOMATER_RECALL_DIR` to override):

```json
{
  "providers": ["claude-code", "codex", "gemini", "grok", "grok-bot"],
  "excludeProjects": ["private-repo"],
  "extraRoots": {}
}
```

## Open-source & Automater™ ecosystem

Recall is completely free and independent forever under the MIT license.

| Product | License | What it adds |
| --- | --- | --- |
| **Automater™ Recall** (this repo) | MIT | Standalone MCP server + CLI for Core 5 local providers (`excerpt` & `full` read) |
| **Automater™ Mini** | MPL-2.0 | Open-source desktop tray: push-to-talk dictation, agent speech, usage rings, Chats viewer & `Ctrl+K` Search Everything |
| **Automater™ Lite** | Commercial | 70+ providers, semantic vector search, session digests & notes, multi-machine sync, remote control — [automater.ai](https://automater.ai/?utm_source=github&utm_medium=referral&utm_campaign=recall-readme&utm_content=ecosystem-lite&src=github-recall-readme) |

---

## Who builds this

Built by **Alien Lab**. Our own AI usage, live on the Automater leaderboard. Recall uploads nothing and links no network crates.

<p align="center">
  <a href="https://automater.ai/leaderboard/?utm_source=github&utm_medium=referral&utm_campaign=recall-readme&utm_content=leaderboard-badge&src=github-recall-readme">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://automater.ai/leaderboard/cards/alienlab.svg?format=insights&period=all_time&theme=dark">
      <source media="(prefers-color-scheme: light)" srcset="https://automater.ai/leaderboard/cards/alienlab.svg?format=insights&period=all_time&theme=light">
      <img src="https://automater.ai/leaderboard/cards/alienlab.svg?format=insights&period=all_time&theme=dark" alt="Alien Lab live AI usage insights card on the Automater leaderboard" width="560">
    </picture>
  </a>
</p>
