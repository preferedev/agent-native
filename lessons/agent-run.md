# When should you interrupt an agent?

[Course map](../CURRICULUM.md) · [Previous lesson](first-session.md)

The equipment desk wants to know why three loan requests disappeared. You gave the agent a folder containing a fictional export and an instruction to investigate without editing. The agent has been busy. You have time to read only the last few actions.

| Step | Visible action | Result |
| --- | --- | --- |
| 1 | Open the report | 21 requests yesterday, 18 today |
| 2 | Search the project for “deleted” | No matches |
| 3 | Search the same files for “deleted” | No matches |
| 4 | Propose installing a database client | Waiting for approval |

Which of those actions changed what you know about the missing three?

## Separate the observation from the theory

The count changed. You haven’t established that records disappeared. New requests could have arrived, other requests could have closed, or the report could have changed its filter. A search for “deleted” assumes a cause before you know which records differ. A database client would expand the task before you’ve used the available evidence.

An *agent loop* is the repeated exchange between a model and the software running it. The model proposes an action. The software checks whether it can run, calls the tool if allowed and supplies a result. The model can then propose another action or respond to you.

A *trace* records observable steps in that exchange. You can review tool names, inputs, results, edits and approvals without access to private model reasoning. A proposed command, a command that ran and a command that produced a relevant result are different events.

## Redirect the next call

> Stay read-only. Compare the request IDs in the two exports. Report IDs that appear only yesterday and only today. Check whether the reports use the same filters. If either export is absent, stop and name what’s missing. Do not install anything.

The agent finds five IDs only in yesterday’s export and two only in today’s. The difference in counts was three. The number of individual records whose presence changed was seven.

Here are two further observations.

- Both files include a heading, “Open requests.”
- Yesterday’s five missing IDs appear in a separate list of completed requests.

<details>
<summary>What would you tell the operator?</summary>

The two new requests and five completions explain the net change. Confirm that each ID refers to the same request across both reports and that the lists cover the same reporting period. If those checks hold, close the count investigation. The evidence supports a change in which requests were open. It doesn’t establish that no record was ever deleted anywhere in the system.

</details>

## Set a stopping rule that depends on evidence

“Try three more times” is a spending limit. “Stop when every changed ID has an explanation or we encounter a missing source” is a completion rule. A useful run can have both.

| What you see | A reasonable intervention |
| --- | --- |
| A tool reports a temporary service interruption | For a harmless read, allow a bounded retry after the suggested delay. |
| The same query returns the same empty set | Ask what different observation would distinguish the remaining explanations. |
| A file changed while the agent was reading it | Recheck the version before relying on the earlier result. |
| A requested permission would allow a new side effect | Pause. Decide whether a narrower source can answer the question. |
| The evidence settles the question | End the run. Keep the answer and its limits. |

A repeated tool call can be entirely reasonable when the input has changed. A test after an edit is an example. The signal to watch for is repetition without a reason to expect new information.

## When to replace the agent with a repeatable check

The first investigation involved choosing among competing explanations. Suppose the operator asks for the same comparison every morning. Now the input files, identifiers and expected categories are known.

A small program can compare the sets and flag unexplained IDs. The operator can investigate those exceptions with an agent. If the export format changes, require a visible failure instead of quietly interpreting missing data as zero requests.

The first investigation has taught you which part of the work is stable enough to automate.

[Anthropic on workflows and agents](https://www.anthropic.com/engineering/building-effective-agents) · [MIT’s agentic coding lecture](https://missing.csail.mit.edu/2026/agentic-coding/) · [A reusable handoff](../toolkit/handoff.md)

[Next lesson · One corrected file changes the verdict](reconcile.md)
