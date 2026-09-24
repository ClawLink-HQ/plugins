# Changelog

All notable changes to this plugin are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.2.0] — 2026-09-24

### Added

- Claude Code support: `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`
  and `.mcp.json`. Install with `/plugin marketplace add ClawLink-HQ/cursor-plugin`.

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
