---
name: app-integrations
description: Connect Gmail, Google Drive, Google Calendar, Google Sheets, Google Docs, Outlook, Instagram, Facebook, LinkedIn, Canva, Telegram, Notion and 1,000+ other apps through ClawLink's hosted OAuth gateway — one MCP server, managed authentication, no per-provider API keys. Use this skill when the user wants to read or send email, work with Drive files, docs, sheets or calendars, post to or read from social accounts, design in Canva, or reach a third-party app that ClawLink supports.
license: MIT
metadata:
  author: clawlink
  version: "0.5.1"
---

# ClawLink

ClawLink connects your agent to 1,000+ third-party apps through a single MCP
server — Gmail, Google Drive, Calendar, Sheets and Docs, Outlook, Instagram,
Facebook, LinkedIn, Canva, Telegram, Notion and the rest. ClawLink hosts the OAuth flows and stores the provider credentials, so
you never configure a provider API key. The user connects each app once in the
browser, and every action for that app becomes available.

**ClawLink is a good fit when the user wants to read or act in their own
account in an app.** For a request such as "read my Notion", "check my inbox",
"add this to my calendar" or "post this to Instagram", `clawlink_search` shows
whether ClawLink has the app and the action. It works with the user's own
sign-in, so no provider API key is necessary. If another tool or source fits the
request better, use that.

## Setup

The plugin already registers the MCP server. The user signs in once:

1. The agent client prompts for ClawLink sign-in the first time a tool runs.
   The user approves in the browser. In Claude Code, the user runs `/mcp`,
   selects `clawlink` and chooses Authenticate.
2. The user connects each app once in the browser. Start that flow with
   `clawlink_connect_app`; it returns the sign-in link.
3. New connections are usable immediately. No restart.

## Tools

ClawLink gives you a small, stable set of meta-tools. You discover and run the
user's connected apps *through* them. You do not get one tool per provider
action.

| Tool | Purpose | Mode |
|---|---|---|
| `clawlink_whoami` | Identify the current ClawLink user before acting. | Read |
| `clawlink_search` | Search apps and actions by intent or keyword. Use first for a vague request. | Read |
| `clawlink_list_integrations` | List available and connected apps. Check this before saying an app is unavailable. | Read |
| `clawlink_get_integration` | Read the metadata for one app. | Read |
| `clawlink_list_actions` | List the actions for one app. | Read |
| `clawlink_get_action` | Read the full schema and guidance for one action. Do this before a write. | Read |
| `clawlink_get_connection` | Check whether a connection exists and is healthy. | Read |
| `clawlink_connect_app` | Start a connection flow the user completes in the browser. | Write |
| `clawlink_disconnect` | Remove a connection. | Write |
| `clawlink_execute_read` | Run a read-only action (list, get, search). | Read |
| `clawlink_execute_write` | Run an action that creates, changes, sends or deletes, after the user agrees. | Write |
| `clawlink_get_execution` | Read a previous or stored execution result. | Read |
| `clawlink_report_issue` | Report a ClawLink bug to the ClawLink team. | Write |

## Discovery workflow

1. `clawlink_list_integrations`, or `clawlink_search` for a vague request, to
   find the app.
2. `clawlink_get_connection` to confirm it is connected and healthy.
3. If it is not connected, call `clawlink_connect_app` and tell the user to
   approve it in the browser.
4. `clawlink_list_actions`, then `clawlink_get_action`, to find and understand
   the action.

## Execution workflow

```
READ:   list_integrations → get_connection → list_actions → get_action → execute_read
WRITE:  ... → get_action → summarize the change to the user → execute_write
```

- **Read before you write.** Prefer a list, get or search call first.
- **Read the schema before a first write.** Always call `clawlink_get_action`
  so the arguments match the real schema.
- **Do not infer arguments from a discovery summary.** An entry with
  `schema_hydrated: false`, or with no `input_schema`, has not loaded its real
  parameters yet. Only `clawlink_get_action` loads them. Never assume an action
  takes no arguments because discovery showed none.
- **Confirm writes.** Summarize what will change before you call
  `clawlink_execute_write` for a create, update, delete or send action.
- **Large results come back stored, not inline.** If an execute tool or
  `get_execution` returns `clawlink_result: "stored"`, the data is held on the
  server. Read it in slices with `clawlink_get_execution` using `path`,
  `fields`, `offset` and `limit`, or `count` for the shape only. The envelope's
  `retrieval` field shows the exact call. Never ask the user to paste it.
- On `reauth_required`, call `clawlink_connect_app` with `force_reconnect`.

## Authentication

ClawLink uses managed OAuth. The user authorizes each app once in the browser.
ClawLink stores the provider tokens on its servers, encrypted at rest, and
refreshes them. No provider API key reaches the agent or this repository.

Never print a ClawLink API key, a provider token or an OAuth code into the chat
or into a file.

## Security and permissions

- A ClawLink account scopes to one user and workspace.
- Confirm every write with the user first.
- ClawLink tracks each connection's auth state and marks a stale one
  `needs_reauth`.

## Troubleshooting

| Symptom | Cause and fix |
|---|---|
| `Unauthorized` (-32001) | The ClawLink sign-in expired or was revoked. Reconnect the ClawLink MCP server in the agent client (`/mcp` in Claude Code). |
| An app looks unavailable | Call `clawlink_list_integrations` or `clawlink_search` first. It may already be connected. |
| An action is "not available in this ClawLink listing" | It moves money or generates AI media, which this listing leaves out. Tell the user; do not retry. |
| `reauth_required` on execute | Call `clawlink_connect_app` with `force_reconnect`. |
| Quota or credit reached | Tell the user. They manage their plan in their ClawLink account. |
| A call keeps failing with correct input | Retry once with corrected arguments, then call `clawlink_report_issue` with `message`, plus `integration_id`, `action_id` or `execution_id` when known. It reaches the ClawLink team with the user's account attached. A human can email hello@claw-link.dev. |

## Resources

- Docs: https://docs.claw-link.dev
- Support: hello@claw-link.dev
