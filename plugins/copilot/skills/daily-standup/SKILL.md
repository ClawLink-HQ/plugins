---
name: daily-standup
description: Build a daily standup update from real activity (yesterday's commits in this repository, the user's open issues in their tracker, today's calendar) and post it to the team channel through ClawLink. Use this skill when the user asks for a standup, a daily update, "what did I do yesterday", or a status post for the team.
license: MIT
metadata:
  author: clawlink
  version: "0.6.0"
---

# Daily standup

Write the three standup answers (done, next, blocked) from evidence, then post
them. The user should only have to correct the draft, not write it.

## Sources, in this order

| Answer | Source | How |
|---|---|---|
| Done | This repository | `git log --author="$(git config user.email)" --since="yesterday 00:00" --pretty='%h %s'`. On a Monday use `--since="last friday 00:00"`. |
| Done, Next | Issue tracker (Linear, Jira, GitHub Issues, Asana, ...) | Through ClawLink: issues assigned to the user that changed state since yesterday, and issues in progress. |
| Next, Blocked | Calendar | Through ClawLink: today's events. A day with 4 or more hours of meetings is a constraint worth one line. |

Use only the apps the user has connected: check with `clawlink_list_integrations`.
A missing source is not an error. Write the standup from what exists, and say
in one line which source was not available.

## Steps

1. Run the git command. Group commits by issue id or by topic. Ten commits on one
   feature are one line.
2. For each connected tracker, find the read action with `clawlink_search`
   (for example "linear list my issues"), load its schema with
   `clawlink_get_action`, and call `clawlink_execute_read` with the narrowest
   filter the schema allows: assignee is the user, updated since yesterday.
   Do not list a whole workspace.
3. Read today's calendar the same way, for today only.
4. Write the draft in the format below.
   - **Done** is past tense and names the outcome, not the activity:
     "Fixed the retry loop in the uploader (#412)", not "Worked on uploader".
   - **Next** has at most three lines. Take them from in-progress issues first.
   - **Blocked** appears only with evidence: an issue with a blocked label or
     state, a review that has waited more than one working day, or something
     the user said. With no evidence, write "Blocked: nothing".
5. Show the draft. Ask where to post it if the user did not say.
6. After the user agrees, post with `clawlink_execute_write`. Resolve the channel
   by name with a read action first. If the team uses one standup thread per
   day, reply in today's thread and do not start a new message.

## Format

```
Standup <date>
Done
- <outcome> (<issue or PR>)
Next
- <at most three lines>
Blocked
- <blocker and who can unblock it> | nothing
```

## Rules

- Never post without the user's agreement in this conversation.
- No private calendar details in the post: "2 h of meetings", not their titles.
- Do not count work from another person's commits or issues.
- An app that needs sign-in: call `clawlink_connect_app` and give the user the link.
