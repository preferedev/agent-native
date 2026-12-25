# Take the next request without starting over

[Course map](../CURRICULUM.md) · [Previous lesson](first-release.md)

Your first release works for someone else. Close the original agent session. Keep the files and your notes. Can you take a request you didn’t anticipate without losing the behavior the person already depends on?

## Get a new constraint

Ask your reviewer to choose a realistic variation after trying the [delivered version](first-release.md). The most useful change breaks an assumption in your brief. A request to change a color may be enough if meaning depends on that color. A new feature that never touches an existing decision may teach you less.

If you have no reviewer yet, open one of these practice variations. Reserve a fresh variation for the independent review.

<details>
<summary>The user no longer has one reliable identifier</summary>

Two records now have the same display name. The person needs to distinguish them and choose the right one. What information was lost in the original design? Protect the existing case with a unique name too.

</details>

<details>
<summary>The product has to work on a shared device</summary>

The next person using the device must not see a previous person’s work. Use fictional information. Predict what will remain after navigation, refresh and reopening. Agree on what clearing the session should mean before promising privacy.

</details>

<details>
<summary>The source can change during a decision</summary>

A visitor opens a record and leaves the page open. An editor corrects the record. How will the visitor know whether it is safe to act? If your product is local, try two successive versions of the data and explain what that simulation cannot establish.

</details>

## Decide what the next run should preserve

Write down exactly which assumption changed. Predict one result that must change and one that must stay the same. Decide whether to accept the request, narrow it or decline it. If you decline an unsafe request, agree on a smaller safe change that still tests the product.

Prepare a [handoff](../toolkit/handoff.md) for a new session. Include the version, the business rule, the observation, the constraint and a way to reproduce the problem. Ask the agent to check the current files against your note before editing. If it proposes a rewrite, ask which requirement the present design cannot represent.

Let it work on a separate copy or branch. Compare the new behavior against your predictions and your reviewer’s example. Have the reviewer try it without coaching. Keep the result even if the agent’s preferred implementation failed.

## Prove recovery

Use a disposable environment. Keep the actual release and real data out of the drill.

1. Open the changed copy. Demonstrate the new behavior so you know which version you are testing.
2. Introduce a harmless failure in that copy. For example, move a required sample file out of the folder. Capture the symptom and the failed check.
3. Restore a separate known-good version using your saved files or version history. Run the original task again. Check the version identifier too.
4. Explain what the restored version loses. If you restored the first release, the second request may still be outstanding.

Rolling code back cannot retract a delivered message or necessarily restore data written in a changed format. If you used persistent storage, run a [recovery drill](../toolkit/recovery.md) with disposable records. Identify what would need separate recovery. Leave live recovery unverified unless you actually performed it.

## Ask for an independent review

If this is your first review, [practice on a fictional delivery](../cases/review.md). Give someone the [review sheet](../toolkit/review.md), the delivered version, safe example data and enough instructions to repeat a check. They should be able to evaluate a claim without access to the original agent conversation.

The reviewer should ask you to explain one surprising result. If the product works but the reason is unclear, narrow the question. Trace the value, reproduce the observation, and explain what would change your mind. An assistant can help you investigate. Give your own decision after inspecting the evidence.

An example of a useful verdict follows.

> I verified that the second version distinguishes duplicate names. The original lookup still works, and the reviewer found the right record without help. We restored the first version in a disposable copy. That version loses the new distinction. Approve the updated private pilot. Public access and recovery of shared records remain untested.

Keep a hold decision when the evidence calls for one. State the remaining risk and the next check that would settle it. A justified hold demonstrates judgment. Return to the working handoff before claiming delivery.

[Git on reversing a change](https://git-scm.com/docs/git-revert) · [Review your evidence](../toolkit/review.md) · [Update your notebook](../PROGRESS.md) · [Return to the course map](../CURRICULUM.md)
