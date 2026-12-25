# Independent release review

[Final project](../lessons/own-brief.md) · [Working brief](brief.md) · [Handoff](handoff.md) · [Course map](../CURRICULUM.md)

Use this sheet to review a small product built with an agent. The builder supplies a version, safe data, a task and instructions for opening it. Keep the original chat private. Agree on whether the proposed release is local, a private pilot or public.

[Practice on a fictional label printer](../cases/review.md) if you want to compare a decision before reviewing a real project.

## For the reviewer

Try the original task without help. Write down the first moment you needed an explanation. Choose one realistic change the builder has not seen. Before asking for an edit, record the outcome you expect and one existing behavior that must survive. If the request is unsafe or impractical, agree on a smaller variation.

Use three evidence states. **Observed** means you saw a demonstration or repeated a check. **Failed** means a relevant example contradicted the claim. **Open** means you lack enough evidence. Name the version and example next to each state. A working demo can leave a privacy question open.

| Ask the builder | What to look for |
| --- | --- |
| Who had the problem? | A specific observation, a useful outcome and one feature left out for a reason. |
| Where does this value come from? | A trace through an input, a decision in the implementation and a visible result. |
| What did the model know? | A distinction between supplied facts, tool observations and guesses. Give the builder an unfamiliar input and ask them to check one agent claim against an independent source. |
| What did you let the agent do? | A boundary, an occasion when the builder redirected or stopped a run, and a fresh session that resumed from the handoff. |
| How did someone use the interface? | An uncoached attempt, a design decision justified by what happened and a keyboard check. |
| Why this design? | Where data lives, who can access it, a simpler alternative and a requirement that would change the choice. |
| What could still be wrong? | A relevant diff, a dependency decision, a reproduced failure, a fresh input and a check that would catch a regression. |
| Can someone depend on the release? | Delivery outside the workspace, an observable failure signal, the new request and a demonstrated recovery with known limits. |

## Make two decisions

**Release.** Approve only the audience and actions covered by the evidence. Hold a version that could expose private information, cause an unauthorized action, or mislead someone about a consequential result. A good average score cannot cancel a critical failure.

**Learning.** For an independent pass, observe evidence in every row, including the unfamiliar change and recovery. Keep missing demonstrations open and repeat only the affected checks. A learner can make a sound decision to hold a release and still need to finish the repair. A private pilot cannot establish public deployment experience.

A solo rehearsal can reveal gaps. Label it a rehearsal until somebody else tries the delivered version.

## Save the outcome

```text
Version, audience and task
What the reviewer could complete without help
New request and expected outcome
One behavior preserved and one changed
Evidence state and example for each row
Failure reproduced and version restored
What recovery left unresolved
Release decision, limits and reason
Learning evidence still open
Smallest next check and who can repeat it
```

[Work through an example verdict](../lessons/next-release.md)
