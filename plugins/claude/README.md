# ClawLink for Claude

A Claude plugin with two parts:

- **The ClawLink MCP server** at `https://claw-link.dev/api/mcp/claude`. Claude signs in to
  ClawLink with OAuth the first time it connects. The plugin holds no key or token.
- **The `app-integrations` skill**, which tells Claude when to use ClawLink and in which order to
  call its tools: find the app and action, check the connection, read the action's schema, then
  run it. Reads and writes are separate tools, and the skill asks Claude to confirm every write
  with the user first.

Through it, Claude can read and act in the apps the user already uses: Gmail, Google Drive,
Calendar, Sheets, Docs, Outlook, Notion, Slack, GitHub, HubSpot, Instagram, LinkedIn and 1,000+
more. Each app is connected once in the browser.

## Install in Claude Code

```
/plugin marketplace add ClawLink-HQ/plugins
/plugin install clawlink@clawlink
```

Then run `/mcp`, select `clawlink` and choose **Authenticate**.

## Data

ClawLink stores provider tokens on its servers, encrypted at rest, and uses them only to run
actions the user triggers. Actions that move money or generate AI media are not available through
this plugin. Privacy policy: <https://claw-link.dev/privacy> · Security: <https://trust.claw-link.dev>
· Support: hello@claw-link.dev
