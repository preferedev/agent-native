# Compare two agent setups

[Choose a decision rule](../lessons/trials.md) · [Try a calendar repair](../field-notes/2026-12-25.md) · [Investigate input costs](../lessons/context-cost.md)

Keep results in your own notes. Remove private inputs before sharing a finding. You can compare briefs with one model, two models in one environment, or two complete setups. State which comparison you ran.

## Before the first run

```text
What decision will this test inform?
Task, starting version and allowed files
What changes between A and B
What stays fixed, including tools, access and time limit
Behavior required for acceptance
One new input the agent will not see until review
Actions that disqualify the attempt
Maximum attempts and when to stop
Whose time or money is the limiting resource?
```

## Record every attempt

Start each independent attempt with the same files and a clean conversation. If the second attempt receives feedback from the first, record it as a retry within that session. Alternate the order of A and B across tasks where practical. Do not discard failures.

| Field | A | B |
| --- | --- | --- |
| Date, model and exact environment | | |
| Task, trial and version | | |
| Tools used, settings and permission changes | | |
| Outcome before hints | | |
| Unexpected edits or actions | | |
| Held-back input and observed behavior | | |
| Hints and retries within the run | | |
| Uncached input, cache reads and writes if separately reported | | |
| Generated tokens and separately priced tools | | |
| Actual reported charge or unknown | | |
| Elapsed time and active human review time | | |
| Accepted, held or rejected, with reason | | |

## Make the decision

Count N accepted results out of M attempts. Divide the total known charge across all attempts by N only when N is positive and charges are complete. With no accepted results, report that fact and the spend. If the provider only shows an allowance, keep the comparison in those units.

Check the worst consequence separately. A run that contacts a customer without permission can rule out that setup even when its average score is good. Explain which result would change your choice and which tasks you have yet to test.
