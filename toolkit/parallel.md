# Decide what can run in parallel

[When to split the work](../lessons/delegate.md) · [A clean merge that broke a rule](../lessons/combined-change.md)

Write the result that must hold after the changes meet. For example, the page may offer a reservation only when the catalog confirms availability.

## Identify the dependency

| Question | Example |
| --- | --- |
| What does one task produce that another consumes? | A catalog status becomes an action on the page. |
| Which assumption might change? | There may be more than two statuses. |
| Who decides the unresolved behavior? | The desk operator decides what to do with a kit under repair. |
| What work can begin independently? | Write expected examples, inspect existing consumers, try wording on a narrow screen. |
| Which edit must wait? | The final mapping of new states to actions. |

## Give each worker a boundary

```text
Shared starting version and agreed rule
Specific question or deliverable
Files this worker owns
Files, services and side effects outside scope
Decision that requires a pause
Evidence to return, including skipped checks
Who will combine the changes
```

If two workers need to edit the same logic, assign one owner. To get an independent opinion, give the reviewer the requirement before revealing the proposed solution.

## Review the combined version

Record the version you tested. Recheck the old examples, the new state and an unfamiliar value. Include a test that crosses the boundary between the two changes. If the merged behavior fails, preserve the smallest failing case before deciding which change to revise.
