# ClawLink for Cursor

Give your agent the apps you already use — Gmail, Google Drive, Calendar, Sheets,
Docs, Instagram, Facebook, LinkedIn, Canva, Outlook, Notion and **1,000+ more**.

You sign in to each app once in the browser. ClawLink runs the OAuth flows, holds
the tokens and refreshes them, so there is no API key to paste and no config file
to edit — not for the first app, and not for the fiftieth.

## Install

Install from the Cursor Marketplace, or add this repository as a plugin.

The plugin registers one MCP server (`https://claw-link.dev/api/mcp`). Cursor
prompts for ClawLink sign-in the first time a tool runs, then you connect each
app in the browser at
[claw-link.dev](https://claw-link.dev/sign-in?utm_source=cursor-plugin&utm_medium=readme).

New connections are usable immediately. No restart.

## What it contains

| Component | Path | Description |
|---|---|---|
| MCP server | `mcp.json` | ClawLink's hosted MCP endpoint, over Streamable HTTP with client-managed OAuth. |
| Skill | `skills/app-integrations/` | Teaches the agent when to reach for ClawLink, and the discovery and execution order. |

This plugin follows the [Agent Plugins](https://agent-plugins.org) specification
v1.1.0, so it loads in Cursor and in any other conforming client.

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

- **No credential ships in this repository.** `mcp.json` carries a URL and
  nothing else. Authorization is handled by Cursor through OAuth.
- **No provider API key reaches your machine.** ClawLink stores provider tokens
  on its servers, encrypted at rest, and uses them only to run actions you
  trigger.
- **Writes are confirmed.** The bundled skill instructs the agent to summarize
  any create, update, delete or send before it runs.

Security details and subprocessors: <https://trust.claw-link.dev>

## Pricing

A new account gets a 14-day trial with 1,000 tool calls. Plans are listed at
[claw-link.dev/pricing](https://claw-link.dev/pricing?utm_source=cursor-plugin&utm_medium=readme).

## Links

- Website: <https://claw-link.dev>
- Docs: <https://docs.claw-link.dev>
- Support: <hello@claw-link.dev>

## License

MIT — see [LICENSE](LICENSE).
