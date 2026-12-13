# Changelog

All notable changes to this plugin are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## Copilot package [0.6.0] — 2026-12-13

### Changed

- `plugins/copilot` now ships three task skills in place of the general `app-integrations`
  skill: `release-announcement`, `daily-standup` and `support-thread-to-issue`. The
  awesome-copilot maintainers rejected the general skill because the MCP server already
  provides the schema, retrieval and write tools, and asked for distinct task workflows.
- The Copilot package has its own version from here. The other host packages stay at 0.5.0.

## [0.5.0] — 2026-12-09

### Changed

- The Claude plugin moved to `plugins/claude/` (manifest with icon, privacy policy URL and the MCP
  server inline). The marketplace points there. The Claude directory scans the whole submitted
  folder, so the other hosts' files must stay outside it.

## [0.4.0] — 2026-12-09

### Changed

- Every package now uses ClawLink's app-directory endpoint, `https://claw-link.dev/api/mcp/claude`.
  Reads and writes are separate tools (`clawlink_execute_read`, `clawlink_execute_write`), and
  actions that move money or generate AI media are left out, as the plugin directories require.
- The skill names only the tools that endpoint serves, and has no sign-up or pricing links.
  `scripts/check.mjs` enforces both.

## [0.3.0] — 2026-12-09

### Added

- GitHub Copilot: `.github/plugin/marketplace.json` and `plugins/copilot/`.
  Install with `copilot plugin marketplace add ClawLink-HQ/plugins`.
- Google Antigravity: `plugins/antigravity/`. Install with
  `agy plugin install https://github.com/ClawLink-HQ/plugins/tree/main/plugins/antigravity`.
- MiniMax: `plugins/minimax/`, a skills-only package that uses the ClawLink CLI.
- Microsoft 365 Copilot: `plugins/m365-copilot/`, a declarative agent package and its build script.
- `scripts/check.mjs`: copies the skill into each host folder and checks each host's rules.

## [0.2.0] — 2026-09-24

### Added

- Claude Code support: `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`
  and `.mcp.json`. Install with `/plugin marketplace add ClawLink-HQ/plugins`.

### Fixed

- The skill named tools `clawlink.search` etc. The MCP server exposes them as
  `clawlink_search`, `clawlink_execute` and so on. The skill now uses those names.
- Removed the "14-day trial with 1,000 tool calls" claim. It was out of date.
- The skill no longer assumes Cursor is the client.

## [0.1.0] — 2026-09-13

### Added

- Initial release.
- ClawLink hosted MCP server (`https://claw-link.dev/api/mcp`) over Streamable
  HTTP, with client-managed OAuth.
- `app-integrations` skill: when to reach for ClawLink, plus the discovery and
  execution order.
