# ClawLink for MiniMax

The MiniMax Plugin Marketplace (MiniMax Code and MiniMax Agent) accepts no package that holds a
credential, and admits an authenticated MCP server only through its separate App/Connector
program. So this plugin is **skills-only**: `skills/clawlink/SKILL.md` teaches the agent to use
the ClawLink CLI (`npx -y @useclawlink/cli`). The user signs in once with `login`, which opens a
browser page; no key goes in the package or the chat.

The skill is a copy of the CLI's own `SKILL.md` (`@useclawlink/cli` on npm). Keep them the same.

Package rules (from MiniMax's submission guide): `.minimax-plugin/plugin.json` at the plugin root,
ASCII paths, no symlinks, scripts or executables, no credentials, at most 3 `exampleQueries`,
`version` bumped on every content change. `node scripts/check.mjs` checks them.

Submission: MiniMax's Feishu form, source = this repository, subdirectory `plugins/minimax`.
