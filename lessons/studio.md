![](../assets/lessons/studio.png)

# Would you authorize Friday’s reminders?

[Course map](../CURRICULUM.md) · [Previous lesson](ownership.md)

The studio from the [specification lesson](spec.md) is ready to pilot a private report. Maya has ten minutes before a staff meeting. She wants a shortlist she can trust.

The agent has built a candidate. It starts, returns a plausible total, and excludes the fully paid invoice. Its author suggests enabling automatic email delivery once you approve the report.

You have two decisions. Is the output reliable enough for Maya to review? What authority, if any, should the agent receive after you fix it?

## The agreed policy

Today is Friday, November 20, 2026, in the studio’s local time. All amounts are in US dollars. The studio has settled the question it left open in the original brief.

1. The payment feed must have refreshed within the last 30 minutes. Exactly 30 minutes is acceptable. If its age is unknown or greater than 30, pause the entire report and return empty lists.
2. On a fresh feed, route disputed invoices, pending transfers, and any invoice with an unknown billed or paid amount to manual review. Do this before deciding eligibility.
3. Among the remaining invoices, include only those due before today with a positive outstanding balance. Subtract confirmed payments. Omit the rest.
4. This report may prepare a private list. It has no authority to send anything.

## The snapshot

The last successful refresh was 12 minutes ago. These are the [original six records](../labs/studio/friday.json).

| Invoice | Due | Billed | Paid | State |
| --- | --- | ---: | ---: | --- |
| A | Nov 19 | $800 | $0 | Dispute |
| B | Nov 19 | $800 | $500 | Clear |
| C | Nov 20 | $800 | $0 | Clear |
| D | Nov 19 | $800 | $0 | Pending transfer |
| E | Nov 18 | $400 | Unknown | Clear |
| F | Nov 17 | $250 | $250 | Clear |

The candidate marked the report ready. It listed A, B, C, D, and E for a total of $3,100. It sent nothing to manual review.

Take a position before reading the agent’s code. Decide which rows you would put in front of Maya. Identify the first fact that would stop the entire run.

## Direct the repair

You can review this case on the page or run the [offline report lab](../labs/studio/README.md). The lab includes the candidate, the input, and six checks. No accounts or services are involved.

If you run it, give the agent a disposable copy of the lab. Set the scope of the edit, tell it which results to preserve, and require the failing cases before approving the repair. Check whether it changed the records, the expected answers, or the clock to make the tests pass.

<details>
<summary>Review the result with Maya</summary>

Only B belongs on the shortlist. Its balance is $300. A, D, and E require human review. C is still within its payment window. F is settled.

The [candidate’s filter](../labs/studio/report.mjs) includes today. It ignores the state of the payment and the age of the feed. In JavaScript, `400 - null` evaluates to `400`. The program inferred a debt from missing information.

A small repair can handle the global pause first, then classify exceptions, then compute the balance for complete records. That order keeps uncertainty out of arithmetic. The report should be repeatable on the same snapshot, with no changes to the source data.

</details>

## The final objection

Maya checks again at the meeting. The report still shows B, which was correct earlier. The feed is now 35 minutes old. A developer says, “It’s fine. We already generated the list.”

A cached report is a statement about a moment in time. It can stay available as history if the studio’s policy allows that. Presenting it as an actionable list after expiry breaks the freshness rule. Check whether the interface shows the last refresh and whether it rechecks the age before reuse. The lab evaluates a supplied age on each run. It cannot notice time passing between runs.

## Give a release recommendation

A good recommendation distinguishes what you verified from what remains outside the program’s reach.

> Hold the original version. After the repair, allow a staff-only pilot on fresh snapshots, subject to checking the studio’s real record format. Recheck freshness before anyone acts on a saved list. Keep delivery disconnected. We haven’t verified recipient matching, retries, or what happens when a payment arrives after approval.

This is an example of a defensible recommendation if those checks passed. You can also hold the pilot if the evidence is incomplete. A polished report is a poor reason to expand what the agent is allowed to do.

[Review your own product](../PROGRESS.md) · [Return to the field guide](../README.md)
