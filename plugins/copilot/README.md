# ClawLink for GitHub Copilot

A GitHub Copilot plugin ([Agent Plugins](https://agent-plugins.org) 1.1.0) with two parts:

- **The ClawLink MCP server** at `https://claw-link.dev/api/mcp/claude`. Copilot signs you in to
  ClawLink with OAuth the first time it connects. The plugin holds no key or token.
- **The `app-integrations` skill**, which tells Copilot when to use ClawLink and in which order
  to call its tools.

## Install

Copilot CLI:

```bash
copilot plugin marketplace add ClawLink-HQ/plugins
copilot plugin install clawlink@clawlink
```

VS Code (Copilot agent mode): add `ClawLink-HQ/plugins` as a plugin marketplace, then install
`clawlink` from it.

Sign in to ClawLink when Copilot asks. Then ask Copilot to connect an app; it gives you the
sign-in link for that app.

A free check that runs no app action: ask Copilot "Use ClawLink to list my connected apps."

Source: [github.com/ClawLink-HQ/plugins](https://github.com/ClawLink-HQ/plugins) · Docs:
[docs.claw-link.dev](https://docs.claw-link.dev)
