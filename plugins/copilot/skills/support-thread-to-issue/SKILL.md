---
name: support-thread-to-issue
description: Turn a customer report (an email thread, a Slack or Teams thread, a help desk ticket) into an engineering issue with reproduction steps and code pointers from this repository, file it in the team's tracker, and draft the reply to the customer, through ClawLink. Use this skill when the user asks to file a bug from an email or ticket, triage a customer report, or create an issue from a support thread.
license: MIT
metadata:
  author: clawlink
  version: "0.6.0"
---

# Support thread to issue

A customer report arrives as prose in one app. Engineering needs it as an issue
in another app, with enough detail to start work. This skill does the
translation and uses the open repository to add what support cannot: where in
the code the problem probably is.

## Steps

1. **Read the whole report.** Find the thread with `clawlink_search` for the
   right read action (for example "gmail fetch thread", "zendesk get ticket"),
   then `clawlink_execute_read`. Read every message of the thread, not only the
   last one. If the result comes back stored, page it with `clawlink_get_execution`.
2. **Extract the facts.** Fill this table. Write "not stated" where the customer
   did not say. Do not guess.

   | Field | Value |
   |---|---|
   | What the customer did | |
   | What they expected | |
   | What happened (exact error text) | |
   | When, and how often | |
   | Account, plan, environment, version | |
   | Impact (blocked, degraded, cosmetic) | |

3. **Look in the repository.** Search the code for the exact error text first,
   then for the feature's names. Record up to three places as `path:line` with
   one sentence each on why they are relevant. If you find nothing, say so. Do
   not point at code you did not open.
4. **Check for a duplicate.** Search the tracker for the error text and the
   feature name with a read action. If an open issue matches, stop and show it:
   the right action is a comment on that issue, not a new one.
5. **Draft the issue** in the format below, and **draft the customer reply**:
   two to four sentences that confirm what you understood, say what happens
   next, and ask for the one most useful missing fact. No promise of a date.
6. **Show both drafts. Wait for the user to agree.**
7. **File the issue** with `clawlink_execute_write` (load the schema with
   `clawlink_get_action` first; resolve team, project and label ids with read
   actions, never by guessing). Then put the issue link in the reply.
8. **Save the reply as a draft** in the support app when it has a draft action.
   Send it only if the user said to send. Report the issue link and where the
   draft is.

## Issue format

```
Title: <symptom in the customer's terms> when <action>

Report
<2 to 3 sentences, plain>

Steps to reproduce
1. ...
Expected: ...
Actual: ... (exact error text)

Environment: <plan, version, browser or OS>
Impact: <blocked | degraded | cosmetic>, <how many customers, if known>

Code pointers
- path/to/file.ts:120  <why>

Source: <link to the thread or ticket>
```

## Rules

- Remove personal data from the issue: no customer email address, phone number
  or full name. Refer to the customer by account id or company, and link the
  source thread for people who have access.
- Never paste a password, token or key from the thread into the issue.
- One report, one issue. Two unrelated problems in one thread become two issues.
- If the tracker or the support app is not connected, call `clawlink_connect_app`
  and give the user the link. Keep the drafts in the chat so no work is lost.
