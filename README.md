# ClawLink plugin for Claude Code, Cursor, GitHub Copilot, Antigravity, MiniMax and Microsoft 365 Copilot

Give your agent the apps you already use — Gmail, Google Drive, Calendar, Sheets,
Docs, Instagram, Facebook, LinkedIn, Canva, Outlook, Notion and **1,000+ more**.

You sign in to each app once in the browser. ClawLink runs the OAuth flows, holds
the tokens and refreshes them, so there is no API key to paste and no config file
to edit — not for the first app, and not for the fiftieth.

## Install

**Claude Code**

```
/plugin marketplace add ClawLink-HQ/plugins
/plugin install clawlink@clawlink
```

Then run `/mcp`, select `clawlink` and choose **Authenticate**.

**Cursor**: install from the Cursor Marketplace, or add this repository as a plugin.
Cursor prompts for ClawLink sign-in the first time a tool runs.

**GitHub Copilot** (CLI; VS Code takes the same marketplace):

```
copilot plugin marketplace add ClawLink-HQ/plugins
copilot plugin install clawlink@clawlink
```

**Google Antigravity**:

```
agy plugin install https://github.com/ClawLink-HQ/plugins/tree/main/plugins/antigravity
```

Then sign in under **Customizations > Installed > clawlink** (App) or with `/mcp` (CLI).

**MiniMax** (MiniMax Code and MiniMax Agent): install ClawLink from the MiniMax Plugin
Marketplace. It is a skill that uses the ClawLink CLI; see [`plugins/minimax`](plugins/minimax).

**Microsoft 365 Copilot**: an admin uploads the app package. Build and setup steps:
[`plugins/m365-copilot`](plugins/m365-copilot).

The plugin registers one MCP server (`https://claw-link.dev/api/mcp/claude`), ClawLink's app-directory endpoint: reads and writes are separate tools, and actions that move money or generate AI media are left out. For those, add `https://claw-link.dev/api/mcp` to your client by hand. After
sign-in, you connect each app in the browser at
[claw-link.dev](https://claw-link.dev/sign-in?utm_source=agent-plugin&utm_medium=readme).

New connections are usable immediately. No restart.

## What it contains

| Host | Folder | What it holds |
|---|---|---|
| Claude Code / Claude directory | `.claude-plugin/marketplace.json` → `plugins/claude/` | Claude plugin (MCP server in `plugin.json`) + skill |
| Cursor and other Agent Plugins clients | `plugin.json`, `mcp.json`, `skills/` | [Agent Plugins](https://agent-plugins.org) 1.1.0 |
| GitHub Copilot | `.github/plugin/marketplace.json` → `plugins/copilot/` | Agent Plugins package |
| Google Antigravity | `plugins/antigravity/` | `plugin.json` + `mcp_config.json` + skill |
| MiniMax | `plugins/minimax/` | `.minimax-plugin/plugin.json` + the CLI skill (MiniMax admits no authenticated MCP in a plugin) |
| Microsoft 365 Copilot | `plugins/m365-copilot/` | Declarative agent with ClawLink's MCP server as its action |

Every MCP entry is the URL `https://claw-link.dev/api/mcp/claude` and nothing else; the client runs the
OAuth sign-in. `skills/app-integrations/` is the one source of the MCP skill: run
`node scripts/check.mjs --write` after you edit it, which copies it into each host folder and
checks every host's package rules (CI runs the same check).

## How it works

```
Cursor  ──MCP──▶  claw-link.dev/api/mcp  ──▶  Gmail · Drive · Sheets · Instagram · …
                         │
                         └── holds the OAuth tokens, refreshes them,
                             normalizes every provider into one action shape
```

The agent gets a small, stable set of meta-tools (`search`, `list_integrations`,
`get_action`, `execute`, …) rather than one tool per provider action. It
discovers what the user has connected, reads the action schema, then executes.

## Security

- **No credential ships in this repository.** `mcp.json` and `.mcp.json` carry a URL
  and nothing else. Your agent client runs the OAuth sign-in.
- **No provider API key reaches your machine.** ClawLink stores provider tokens
  on its servers, encrypted at rest, and uses them only to run actions you
  trigger.
- **Writes are confirmed.** The bundled skill instructs the agent to summarize
  any create, update, delete or send before it runs.

Security details and subprocessors: <https://trust.claw-link.dev>

## Pricing

Plans are listed at
[claw-link.dev/pricing](https://claw-link.dev/pricing?utm_source=agent-plugin&utm_medium=readme).

## Links

- Website: <https://claw-link.dev>
- Docs: <https://docs.claw-link.dev>
- Support: <hello@claw-link.dev>

## License

MIT — see [LICENSE](LICENSE).
