---
name: release-announcement
description: Write release notes from the commits and merged pull requests of this repository, then publish them where the team reads them (a Slack or Teams channel, a Notion or Confluence page, an email to a list) through ClawLink. Use this skill when the user asks to announce a release, write a changelog and post it, tell the team or customers what shipped, or send release notes.
license: MIT
metadata:
  author: clawlink
  version: "0.6.0"
---

# Release announcement

Turn the changes between two points in this repository into release notes, and
publish them to the apps the user names. The repository is the source of truth.
ClawLink is only the way out to chat, docs and email.

## Inputs

Ask only for what you cannot find:

- **Range.** Default: the last tag to `HEAD` (`git describe --tags --abbrev=0`).
  With no tag, ask for a start commit or a date.
- **Audience.** `team` (default) or `customers`. It changes the wording, not the facts.
- **Destinations.** For example "#releases in Slack and the Changelog page in Notion".

## Steps

1. **Collect the changes from git, not from memory.**
   `git log --no-merges --pretty='%h %s (%an)' <range>` and `git diff --stat <range>`.
   If the repository is on GitHub and the user has the GitHub app connected in
   ClawLink, read the merged pull requests in the range for titles and labels.
   Otherwise use the commit subjects.
2. **Group, then drop noise.** Groups in this order: Breaking changes, New,
   Improved, Fixed, Internal. Leave out merge commits, version bumps, lint and
   formatting commits, and reverted pairs (a commit and its revert).
3. **Write for the audience.**
   - `team`: keep pull request numbers and authors. Keep the Internal group.
   - `customers`: no author names, no internal ticket ids, no Internal group.
     Say what the user can now do. Do not describe the code.
   - A breaking change always says what to do about it.
4. **Show the draft and the destination list. Wait for the user to agree.**
   Nothing is published before this.
5. **Publish, one destination at a time.** For each destination, find the action
   with `clawlink_search` (for example "slack send message to channel"), load
   its schema with `clawlink_get_action`, then call `clawlink_execute_write`.
   - Chat: resolve the channel by name with a read action first. Never guess a
     channel id. Post the short form (title, 3 to 6 lines, link to the full notes).
   - Docs: add a new section at the top of the changelog page. Do not replace
     the page.
   - Email: create a draft if the app has a draft action, and tell the user to
     send it. Send directly only if the user said so in this conversation.
6. **Report.** List each destination with the link or id that the write returned.
   If one destination failed, the others stay published: say which one failed
   and why, and do not retry a write more than once.

## Draft format

```
<Product> <version> (<date>)

Breaking changes
- <what changed>. <what to do>.

New
- <capability, in the user's words> (#123)

Improved
- ...

Fixed
- ...
```

## Rules

- Do not invent a change. Every line maps to at least one commit or pull request.
- Do not publish a line about a security fix before the user confirms it is public.
- An app that is not connected: call `clawlink_connect_app`, give the user the
  link, and continue with the other destinations.
- A result that comes back stored: read it with `clawlink_get_execution`.
