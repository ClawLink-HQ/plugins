# ClawLink for Google Antigravity

This plugin connects Google Antigravity to ClawLink's hosted MCP server
(`https://claw-link.dev/api/mcp`) and adds the `app-integrations` skill. Through it, Antigravity
can read and act in the apps you already use — Gmail, Google Drive, Calendar, Sheets, Docs,
Outlook, Notion, Slack, Instagram, LinkedIn and 1,000+ more.

## What's included

- `mcp_config.json`: connects to `https://claw-link.dev/api/mcp` over Streamable HTTP with OAuth
  sign-in. The plugin holds no credentials, runs no local code, and installs no hooks or scripts.
- `skills/app-integrations/SKILL.md`: teaches Antigravity when to use ClawLink, how to find an
  app and action, and to confirm every write with you first.

## Install

From the Antigravity CLI:

```bash
agy plugin install https://github.com/ClawLink-HQ/plugins/tree/main/plugins/antigravity
```

Then sign in to ClawLink once:

- **Antigravity App**: open **Customizations > Installed**, open `clawlink`, and complete the
  OAuth sign-in on its **MCP** tab.
- **Antigravity CLI**: run `/plugin` (expand `clawlink` under **Installed** and choose
  **Sign in**) or `/mcp`.

Then connect each app once in the browser at
[claw-link.dev](https://claw-link.dev/sign-in?utm_source=agent-plugin&utm_medium=readme), or ask
Antigravity to connect one for you.

A free check that runs no app action: ask Antigravity "Use ClawLink to list my connected apps."

## Data

ClawLink stores provider tokens on its servers, encrypted at rest, and uses them only to run
actions you trigger. Security details: <https://trust.claw-link.dev> · Pricing:
<https://claw-link.dev/pricing> · Support: hello@claw-link.dev
