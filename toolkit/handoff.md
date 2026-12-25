# Hand work to another session

[When to change sessions](../lessons/context.md) · [Print desk example](../lessons/handoff.md) · [Release review](review.md)

Copy this into a private note when the next session would otherwise have to reconstruct a decision. Leave out sensitive data and temporary credentials. Replace machine-specific paths with project-relative filenames.

```text
Target version and working copy
User outcome and nonnegotiable rule
What changed and where
Last observed result and the steps to repeat it
Expected result and its source
What I ruled out and the evidence
What remains uncertain
Permitted actions and the next stopping point
What to preserve or restore
```

## Check the note against reality

Start a fresh session with the note and the reviewed workspace. Ask it to identify one claim it can verify without editing. Compare its observation with yours. If they disagree, first confirm the file, version and input.

## Example when a deployment looks stale

> The published page requests cover.txt. A returning test session received A without contacting the local service. A single cache bypass returned B from the service. The next normal read still returned A. In the disposable test only, check which response a new filename produces. Preserve the current page and existing file. Report status, body and service request count. Stop before changing any deployment.

This note describes the [local experiment](../cases/README.md). The evidence is specific to that session. A live customer report needs a new observation.
