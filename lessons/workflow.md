# Should an agent run the desk every morning?

[Course map](../CURRICULUM.md) · [Previous lesson](connectors.md)

The desk now asks for the investigation you just practiced every morning at 8. Staff want a list of unexplained changes before pickup opens. A developer proposes scheduling the same agent conversation.

What part of yesterday's work still requires judgment today?

## Keep the parts you can specify

Comparing two lists of stable IDs is predictable. Reject blank IDs, flag duplicates, list arrivals and departures, and match departures to completions. The same inputs and rules should produce the same result. A small program can do that without another model call.

The [independent check](../cases/requests/verify.py) illustrates the comparison. It also expects particular IDs because it checks a known exercise. Scheduling that file unchanged would fail as soon as the desk got a new customer. Preserve the comparison and move the fixed expectations into tests.

A *workflow* fixes the path through the work. A workflow can still call a model at a specific step. For example, it might ask for a plain-language explanation of a verified list, then check that each reported ID actually appears in that list. When staff can act directly on the list, even that call may be unnecessary.

## Where an agent might earn the extra cost

Suppose one request was split into two after a partial pickup. Another appears under a replacement ticket. Resolving either may require different lookups. The action needed next depends on what the first record reveals.

An agent could choose among approved read operations. Give it only the exceptional IDs and an allowed source list. Ask it to return the supporting record for each proposed link. Limit the number of lookups and make “unresolved” an acceptable result. Staff decide whether to change a record.

Compare the options on the same set of exceptions. Include a case where two tickets have similar descriptions but belong to different orders. Measure incorrect matches, unresolved cases and staff review time. A system that clears more exceptions by guessing can make the morning report less trustworthy.

## Design the unattended run

The schedule introduces failure modes a person watching the chat would normally catch.

| What happens at 8 am? | Expected behavior |
| --- | --- |
| Tuesday's export hasn't arrived | Mark the report incomplete. Never substitute an empty list. |
| The same export arrives twice | Recognize the same input revision. Avoid sending a duplicate report. |
| A corrected report replaces the original | Publish a distinct revision and identify which result it supersedes. |
| A lookup exceeds the budget | Keep the unresolved IDs and route them to a person. |
| The job never starts | Someone can see that today's report is missing. |

A stable run identity might include the desk, business date and input revisions. A separate check for a missing report matters because a job that never starts cannot alert you from its own last line.

## Choose the first rollout

<details>
<summary>Compare one reasonable deployment order</summary>

Start with the deterministic comparison and a private report beside the existing process. Inspect discrepancies before anyone relies on it. Add agent-assisted investigation only if a repeated class of exceptions justifies the access and review cost. Leave live corrections and notifications outside that authority.

If the desk sees one unusual case a month, a manual investigation may be cheaper to operate. If every exception is a predictable replacement ID, an explicit mapping might eliminate the need for an agent.

</details>

[Anthropic’s workflow and agent patterns](https://www.anthropic.com/engineering/building-effective-agents) · [Review the automation](../toolkit/automation.md) · [Later, handle duplicate delivery](delivery.md)

[Next lesson · One agent or three?](delegate.md)
