# ClawLink for GitHub Copilot

A GitHub Copilot plugin ([Agent Plugins](https://agent-plugins.org) 1.0.0) with three task
skills and the MCP server they use to reach apps outside the repository.

## Skills

| Skill | What it does |
|---|---|
| `release-announcement` | Writes release notes from the commits and merged pull requests in a range, then publishes them to the chat channel, docs page or email list you name. |
| `daily-standup` | Builds done / next / blocked from yesterday's commits, your open issues and today's calendar, then posts it to the team channel. |
| `support-thread-to-issue` | Reads a customer email, chat thread or help desk ticket, adds reproduction steps and code pointers from the repository, checks for a duplicate, files the issue and drafts the reply. |

Each skill starts from the repository (git history, code search) and shows a draft first.
Nothing is posted, filed or sent before you agree.

## MCP server

`https://claw-link.dev/api/mcp/claude` (streamable HTTP). Copilot signs you in to ClawLink with
OAuth the first time it connects. The plugin holds no key or token and runs no local code. Reads
and writes are separate tools (`clawlink_execute_read`, `clawlink_execute_write`).

## Install

Copilot CLI:

```bash
copilot plugin marketplace add ClawLink-HQ/plugins
copilot plugin install clawlink@clawlink
```

VS Code (Copilot agent mode): add `ClawLink-HQ/plugins` as a plugin marketplace, then install
`clawlink` from it.

Sign in to ClawLink when Copilot asks. A skill that needs an app you have not connected gives
you the sign-in link for that app and continues with the rest.

Try it: "Write the release notes since the last tag and post them to #releases."

Source: [github.com/ClawLink-HQ/plugins](https://github.com/ClawLink-HQ/plugins) · Docs:
[docs.claw-link.dev](https://docs.claw-link.dev)
