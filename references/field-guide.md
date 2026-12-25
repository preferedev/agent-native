# A field guide to an agent’s work

[Course map](../CURRICULUM.md) · [Research library](README.md)

Use this page when an agent reports something and you need to know what the claim covers.

## “I checked it.”

| What the agent did | What that establishes | What to ask next |
| --- | --- | --- |
| Read a file | The contents of a particular copy | [Which copy is live?](../lessons/model-agent.md) |
| Queried an API | What a service returned for one request | [Which revision, account, and time?](../lessons/request.md) |
| Ran a unit test | One component met the tested expectation | [Does the user action reach it?](../lessons/verification.md) |
| Ran the app locally | One environment works | [Did we ship the same files?](../lessons/release.md) |
| Received a successful response | The service handled that request according to its contract | [Was the requested action finished or queued?](../lessons/delivery.md) |

## “I need more context.”

A **token** is a piece of model input or output. The **context window** limits what fits in a call. **Compaction** shortens older history so work can continue. A **retrieval** step looks up material for the current task. A saved note can supply a decision the next session cannot infer.

If the missing fact is a price that changes every hour, a fresh lookup beats an old transcript. If it is a business rule that must survive every edit, put it in project documentation and protect it with a test.

[Read the handoff case](../lessons/context.md)

## “This integration needs access.”

A **model** proposes an action. The **agent harness** manages the loop and the available tools. A **skill** supplies instructions for a recurring task. **MCP** is a protocol for connecting applications to capabilities. **Permissions** determine which actions can actually run.

To review an integration, ask which data crosses the boundary, where the operation runs, who can trigger it, and whether the result can be undone.

[Trace access to the studio report](../lessons/tools.md)

## “The change is ready.”

A **diff** compares two versions. A **commit** identifies recorded changes in Git history. A **branch** names a line of work. A **pull request** proposes a merge. **CI** runs configured checks. A **deployment** makes a build available in a particular environment. A **rollback** restores a previous running version.

An approved pull request can sit undeployed. A deployment can succeed while serving stale data. Identify the exact revision and one behavior somebody verified on the live product.

[Review a real change](../lessons/checkpoint.md) · [Investigate a release](../lessons/ownership.md)

## “We can scale this.”

**Latency** measures how long an operation takes. **Throughput** describes how much work completes in a period. **Concurrency** means operations overlap. A **cache** reuses earlier results. A **queue** holds work for later processing. A **transaction** can commit related writes together. **Idempotency** protects against extra effects when the same action is repeated.

A slow read, an overloaded worker, and two people claiming one seat are different problems. Ask what currently fails, at which load, and how the proposed change addresses that failure.

[Choose the architecture](../lessons/architecture.md) · [Follow two overlapping bookings](../lessons/last-seat.md)

## “It’s fixed here, but the user still sees the old version.”

First identify the page, the exact resource address it selected and the revision it should contain. Keep private request headers out of the report. Ask for the smallest observation that distinguishes two explanations.

| Observation | Next check |
| --- | --- |
| The page still names the old file | Inspect the delivered HTML and any theme or size selection. |
| The browser reused an earlier response | Request the same address once with the browser cache bypassed. Compare the body. |
| A new network response still contains the old version | Check the deployed artifact and any intermediate caches. |
| The new address returns 404 | Inspect the release folder, path and capitalization. |
| The response contains the right value but the screen is wrong | Check what updates the displayed state and whether a later action overwrote it. |

[Reproduce a stale response](../lessons/stale-release.md) · [Compare other failures](../cases/README.md)
