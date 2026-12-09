# ClawLink for Microsoft 365 Copilot

A declarative agent for Microsoft 365 Copilot whose one action is ClawLink's MCP server. Copilot
reads the tool list at runtime (`tools/list`), so the package does not change when ClawLink's
catalog changes.

`appPackage/` holds the sources: the app manifest (Teams schema 1.30), the declarative agent
(v1.9), the MCP plugin (v2.4, `RemoteMCPServer` runtime with `OAuthPluginVault` auth), the
instructions and the two icons. `build.mjs` fills in the placeholders and writes the zip an admin
uploads.

The package points at `https://claw-link.dev/api/mcp/claude`, ClawLink's directory surface: reads
and writes are separate tools (`clawlink_execute_read` / `clawlink_execute_write`), and it carries
no money-moving or AI-media actions. That is the surface store reviews expect.

## How sign-in works

Microsoft 365 Copilot cannot send an API key to an MCP action. It signs each user in with OAuth
and keeps the tokens in Microsoft's token store. It does not use dynamic client registration, so
it needs one static, confidential OAuth client. ClawLink's authorization server is Clerk
(`https://clerk.claw-link.dev`), and the MCP server accepts any Clerk OAuth token for a ClawLink
user.

## 1. Create the OAuth client in Clerk (once)

Clerk dashboard (production instance), **Configure > OAuth applications > Add**:

| Field | Value |
|---|---|
| Name | ClawLink for Microsoft 365 Copilot |
| Redirect URI | `https://teams.microsoft.com/api/platform/v1.0/oAuthRedirect` |
| Public client | off (confidential: Microsoft sends the client secret) |
| Scopes | `openid profile email` |

Copy the client id and the client secret.

## 2. Register the client with Microsoft (once)

Signed in to the publisher's Microsoft 365 tenant, open the
[Teams Developer Portal](https://dev.teams.microsoft.com), **Tools > OAuth client registration >
New**:

| Field | Value |
|---|---|
| Registration name | ClawLink |
| Base URL | `https://claw-link.dev/api/mcp/claude` (must match the package's MCP URL exactly) |
| Restrict usage by org | Any Microsoft 365 organization |
| Restrict usage by app | Any Teams app |
| Client ID / secret | the values from step 1 |
| Authorization endpoint | `https://clerk.claw-link.dev/oauth/authorize` |
| Token endpoint | `https://clerk.claw-link.dev/oauth/token` |
| Refresh endpoint | `https://clerk.claw-link.dev/oauth/token` |
| Scope | `openid profile email` |
| Enable PKCE | on |

Save, and copy the **OAuth client registration ID**.

## 3. Build the package

```bash
node plugins/m365-copilot/build.mjs --auth-reference-id <registration id>
```

The zip lands in `dist/clawlink-m365-copilot.zip`. Bump `version` in `appPackage/manifest.json`
for every package that replaces one already uploaded. Keep `--app-id` at its default.

## 4. Install it in a tenant

The tenant needs Microsoft 365 Copilot (or Copilot Chat) and custom app upload allowed.

- **Try it yourself**: Teams, **Apps > Manage your apps > Upload an app > Upload a custom app**.
- **An organization**: a Microsoft 365 admin opens the admin center, **Agents > All agents > Add
  agent**, uploads the zip, and chooses who may install it.

Each user then opens ClawLink in Copilot, signs in to ClawLink when asked, and connects their apps.

## 5. Publish to the Agent Store

Submit the same zip in Partner Center (Microsoft 365 and Copilot program, offer type "Apps and
agents for Microsoft 365 and Copilot"). The review needs a screenshot of the agent working in
Copilot and a test ClawLink account in the certification notes. See Microsoft's
[Agent Store validation guidelines](https://learn.microsoft.com/en-us/microsoftteams/platform/concepts/deploy-and-publish/appsource/prepare/review-copilot-validation-guidelines).
