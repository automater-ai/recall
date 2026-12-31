<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/hero-banner.dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/media/hero-banner.light.svg">
    <img src="docs/media/hero-banner.dark.svg" alt="Automater Recall — Local-only AI session memory (MIT, Pure Rust, SQLite FTS5, MCP + CLI, 0 Network Crates)" width="960">
  </picture>
</p>

<p align="center">
  <a href="#quick-start-from-source"><strong>Quick start</strong></a>
  &nbsp;·&nbsp;
  <a href="#how-it-works">How it works</a>
  &nbsp;·&nbsp;
  <a href="#cli-usage">CLI usage</a>
  &nbsp;·&nbsp;
  <a href="#privacy--safety-guarantees">Privacy</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/automater-ai/wingsuit">Automater™ Mini</a>
  &nbsp;·&nbsp;
  <a href="https://automater.ai/?ref=github&amp;utm_source=github&amp;utm_medium=referral&amp;utm_campaign=recall-readme&amp;utm_content=hero-site&amp;src=github-recall-readme">automater.ai</a>
</p>

A free, MIT-licensed, 100% standalone, local-only MCP server and CLI that indexes and searches your past AI coding sessions across the Core 5 local agents:

- **Claude Code** (`~/.claude/projects`)
- **OpenAI Codex** (`~/.codex/sessions`, `archived_sessions`)
- **Gemini CLI** (`~/.gemini/tmp`)
- **Grok CLI** (`~/.grok/sessions`)
- **Grok Bot** (local transcript replicas)

Built in pure Rust with bundled SQLite FTS5 (`WAL` mode). Zero cloud calls, zero telemetry, zero commercial runtime dependencies, and zero Node native-module build issues.

---

## How it works

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/architecture.dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/media/architecture.light.svg">
    <img src="docs/media/architecture.dark.svg" alt="Recall pipeline: read-only local sources, parse and redact with 16 secret rules, SQLite FTS5 WAL index, stdio MCP and CLI with zero network crates" width="960">
  </picture>
</p>

---

## Quick start from source

From a checkout of this repository with Rust installed, run

```bash
cargo install --locked --path crates/automater-recall-bin
automater-recall --version
```

Set the MCP command to `automater-recall` or its absolute path. It serves
`automater_recall_search`, `automater_recall_get` and `automater_status` over stdio.

```json
{
  "mcpServers": {
    "automater-recall": {
      "command": "automater-recall",
      "args": []
    }
  }
}
```

If you already use Automater™ Mini, choose **Agents → Copy MCP config** in Mini
instead. It uses the same local index and adds `automater_usage` for up to two
selected usage rings. Choose one server per client. Only connect trusted clients,
as your client may send tool results to its AI provider.

### Claude Code plugin

After the source install, check that `automater-recall --version` works in the
shell where you start Claude Code. The plugin runs that executable from your
`PATH`. To load the Recall skill and MCP server from the repository root, run

```sh
claude --plugin-dir ./plugins/recall
```

Skip this plugin if you already configured the Mini server in Claude Code.

---

## CLI usage

```bash
automater-recall index                          # build or incrementally refresh index.db
automater-recall status                         # show session/message counts & index path
automater-recall search "ECONNREFUSED"          # full-text BM25 search with query relaxation
automater-recall search --provider gemini       # filter by provider
automater-recall get <session_id> --full        # read masked transcript (excerpt or full)
```

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/demo-terminal.dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/media/demo-terminal.light.svg">
    <img src="docs/media/demo-terminal.dark.svg" alt="Example automater-recall CLI search output with redacted secrets" width="960">
  </picture>
</p>

---

## Privacy & safety guarantees

- **Local-only, zero network crates:** `automater-local-index` and `automater-recall-bin` link no HTTP or networking crates at all.
- **Read-only on provider files:** Transcript sources are never modified, deleted, or locked.
- **Masking before persistence:** 16 secret detection rules (API keys, GitHub/GitLab/npm/PyPI/Slack/Stripe tokens, JWTs, private key blocks, basic-auth URLs) redact sensitive material *before* anything is written to `index.db`.
- **Private trace exclusion:** Thinking/reasoning blocks and tool call/result payloads are dropped during parsing.
- **Shared index with Automater™ Mini:** Both standalone Recall and Automater™ Mini share `~/.automater-recall/index.db` (`%LOCALAPPDATA%\automater-recall\index.db` on Windows) safely over SQLite WAL (`busy_timeout = 5000ms`).

---

## Configuration

Optional `config.json` in the index directory (`AUTOMATER_RECALL_DIR` to override):

```json
{
  "providers": ["claude-code", "codex", "gemini", "grok", "grok-bot"],
  "excludeProjects": ["private-repo"],
  "extraRoots": {}
}
```

---

## Open-source & Automater™ ecosystem

Recall is completely free and independent forever under the MIT license.

| Product | License | What it adds |
| --- | --- | --- |
| **Automater™ Recall** (this repo) | MIT | Standalone MCP server + CLI for Core 5 local providers (`excerpt` & `full` read) |
| **Automater™ Mini** | MPL-2.0 | Open-source desktop tray: push-to-talk dictation, agent speech, usage rings, Chats viewer & `Ctrl+K` Search Everything — [GitHub](https://github.com/automater-ai/wingsuit) · [overview](https://automater.ai/mini/?ref=github&utm_source=github&utm_medium=referral&utm_campaign=recall-readme&utm_content=ecosystem-mini&src=github-recall-readme) |
| **Automater™ Lite** | Commercial | More chat sources, session digests, notes and optional PRO cross-device sync — [automater.ai/lite](https://automater.ai/lite/?ref=github&utm_source=github&utm_medium=referral&utm_campaign=recall-readme&utm_content=ecosystem-lite&src=github-recall-readme) |

<sub>Also available if you want a full local workspace: <a href="https://automater.ai/desktop/?ref=github&amp;utm_source=github&amp;utm_medium=referral&amp;utm_campaign=recall-readme&amp;utm_content=ecosystem-desktop&amp;src=github-recall-readme">Automater™ Desktop</a>.</sub>

Privacy: https://automater.ai/privacy/ · Terms: https://automater.ai/terms/ · Security: [SECURITY.md](SECURITY.md) · License: [MIT](LICENSE)

---

## Who builds this

Built by **Alien Lab**. Our own AI usage, live on the Automater leaderboard. Recall uploads nothing and links no network crates.

<p align="center">
  <a href="https://automater.ai/leaderboard/?ref=github&amp;utm_source=github&amp;utm_medium=referral&amp;utm_campaign=recall-readme&amp;utm_content=leaderboard-badge&amp;src=github-recall-readme">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://automater.ai/leaderboard/cards/alienlab.svg?format=insights&amp;period=all_time&amp;theme=dark">
      <source media="(prefers-color-scheme: light)" srcset="https://automater.ai/leaderboard/cards/alienlab.svg?format=insights&amp;period=all_time&amp;theme=light">
      <img src="https://automater.ai/leaderboard/cards/alienlab.svg?format=insights&amp;period=all_time&amp;theme=dark" alt="Alien Lab live AI usage insights card on the Automater leaderboard" width="560">
    </picture>
  </a>
</p>
