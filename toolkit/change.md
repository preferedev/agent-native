# Review an agent’s change

[Read a proposed edit](../lessons/review.md) · [Design an independent check](../lessons/verification.md) · [Test a migration](../lessons/migration.md)

Start with the original request. Write one behavior that must change and one that must survive. Keep one new input outside the agent's workspace.

## Inspect the diff

- Which version did the agent start from? Which files changed, including new files?
- Follow one value from the input through the changed rule to the output. What happens when it is missing?
- Did the edit change data, test expectations or instructions that defined success? Who authorized a new rule?
- What new package, account, service, script or permission appeared? What happens if you leave it out?
- Can an earlier release still read the result? What will the next person have to maintain?

## Test the reason for the fix

| Check | Expected from the brief | Before | After |
| --- | --- | --- | --- |
| Original failure | | | |
| Known working path | | | |
| Unseen variation | | | |
| Refusal or recovery | | | |

Distinguish a result you observed from an agent's report. If a check passes before and after the repair, ask whether it can detect the original error. If you cannot reproduce the original, record that gap.

## Return a decision

Approve the specific change, request a revision or stop the release. Give one concrete example, its impact and the evidence needed to resolve any concern. Separate a preference about style from a risk to the user.
