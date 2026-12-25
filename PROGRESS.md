# My Agent Native notebook

Use the checkboxes as bookmarks. GitHub displays this shared template. It won’t save a personal checkmark here. Copy the list into your notes, or [download the course](START.md) and copy this file as `my-progress.md` beside the original. In your copy, replace `[ ]` with `[x]`. Git ignores that filename locally. A ZIP of the entire folder can still include it. Keep sensitive information elsewhere.

<details>
<summary>Optional local progress commands</summary>

With Python 3.10 or later, run these from the course folder. The first command reports the first unchecked lesson in course order. The second marks a lesson and creates your copy if needed. The third undoes that mark.

```sh
python3 tools/progress.py
python3 tools/progress.py done hour-late
python3 tools/progress.py reopen hour-late
```

Use the filename from the lesson link without `.md`. Save and close your editor before changing a mark. The [script](tools/progress.py) works offline. If an update adds lessons, copy the missing rows from this template into your notebook. If you used an older local notebook, copy your progress into the new filename first. Keep a backup outside the checkout before replacing your course folder.

</details>

## Resume here

- Last working version
- Last decision and the evidence behind it
- Next action
- One open question

## Where I am

### Product judgment

- [ ] [The tests passed. You missed the show.](lessons/hour-late.md)
- [ ] [Would you build the map?](lessons/problem.md)
- [ ] [What would make you abandon the feature?](lessons/evidence.md)
- [ ] [A specification that survives the first exception](lessons/spec.md)

### Models and evidence

- [ ] [Did it open the file?](lessons/model-agent.md)
- [ ] [What a model learns from examples](lessons/learning.md)
- [ ] [Why did it finish the sentence that way?](lessons/next-token.md)
- [ ] [Which policy did the model receive?](lessons/retrieval.md)
- [ ] [What if none of the search results answer the question?](lessons/search-trial.md)
- [ ] [Who actually gets the recording?](lessons/decode-a-launch.md)
- [ ] [Can the model see the word “never”?](lessons/modelcard.md)
- [ ] [Would you switch to the model with 98% accuracy?](lessons/evaluation.md)
- [ ] [Can you afford a second attempt?](lessons/trials.md)

### Directing agents

- [ ] [The cheapest message can start an expensive run](lessons/brief.md)
- [ ] [What can your agent see?](lessons/first-session.md)
- [ ] [When should you interrupt an agent?](lessons/agent-run.md)
- [ ] [One corrected file changes the verdict](lessons/reconcile.md)
- [ ] [The second session forgot why](lessons/context.md)
- [ ] [Why did one lookup cost three times?](lessons/context-cost.md)
- [ ] [How much access does this task need?](lessons/tools.md)
- [ ] [What happens when you connect a tool?](lessons/connectors.md)
- [ ] [Should an agent run the desk every morning?](lessons/workflow.md)
- [ ] [One agent or three?](lessons/delegate.md)
- [ ] [Both branches passed. What did the merge break?](lessons/combined-change.md)

### Software fundamentals

- [ ] [Is an unknown price free?](lessons/follow-data.md)
- [ ] [Why is the page empty?](lessons/page.md)
- [ ] [Why did Reset remember the hold?](lessons/state.md)
- [ ] [Where did the save go?](lessons/request.md)
- [ ] [When does a file stop being enough?](lessons/architecture.md)
- [ ] [What does one row mean?](lessons/schema.md)
- [ ] [Does showing twenty rows make the search cheap?](lessons/query.md)
- [ ] [Who pays when nobody opens the app?](lessons/costs.md)
- [ ] [Can you get back to the working version?](lessons/checkpoint.md)
- [ ] [What did the install change?](lessons/packages.md)
- [ ] [Three pages, two copies, how many sheets?](lessons/sheets.md)

### Design and engineering review

- [ ] [Which price will they remember?](lessons/hierarchy.md)
- [ ] [Which camera would you take home?](lessons/pickup.md)
- [ ] [A visitor has one hand free](lessons/design.md)
- [ ] [Where did the button go?](lessons/focus.md)
- [ ] [Which change would you merge?](lessons/review.md)
- [ ] [All 42 tests passed. Which risk is left?](lessons/verification.md)
- [ ] [All the calculations pass. Why is the tray short?](lessons/handoff.md)

### Reliability and access

- [ ] [Eight seconds for three answers](lessons/waiting.md)
- [ ] [The right neighborhood, the wrong events](lessons/replies.md)
- [ ] [Who gets the last seat?](lessons/last-seat.md)
- [ ] [Two confirmations, one camera](lessons/claims.md)
- [ ] [The email was sent. The request timed out.](lessons/delivery.md)
- [ ] [The draft is hidden. Who can read it?](lessons/permissions.md)
- [ ] [Why does the desk still have my ID?](lessons/lifecycle.md)

### Release and ownership

- [ ] [What are you willing to put online?](lessons/release.md)
- [ ] [Is this preview safe to try?](lessons/preview.md)
- [ ] [The new cover is live. Why do I still see the old one?](lessons/stale-release.md)
- [ ] [The dashboard is green. Customers disagree.](lessons/signals.md)
- [ ] [The old release no longer starts](lessons/migration.md)
- [ ] [A good release breaks on Friday](lessons/ownership.md)
- [ ] [The backup worked. Can the desk reopen?](lessons/restore.md)
- [ ] [Would you authorize Friday’s reminders?](lessons/studio.md)

### Independent project

- [ ] [What will you build without a starter?](lessons/own-brief.md)
- [ ] [Give someone the controls](lessons/first-release.md)
- [ ] [Take the next request without starting over](lessons/next-release.md)

## What can I decide on my own?

Pick a situation outside the project you just practiced. Before opening a worked answer, predict the next action and the fact that would change your mind.

- [A correction arrives after the agent closed the issue.](lessons/reconcile.md) What would make you reopen it?
- [A model ranks opposite policies equally.](lessons/modelcard.md) Which input would you inspect?
- [A backup passes every structural check.](lessons/restore.md) Which promise might still be broken?
- [A revised label printer is ready for review.](cases/review.md) What can you approve today?

These are rehearsals. Keep the independent assessment for an unfamiliar change someone else chooses.

## Before you ship the events board

Ask a peer to review the working version and the evidence. An agent can help run checks. Keep your own release decision.

| Question | Evidence to bring | Revisit if missing |
| --- | --- | --- |
| Does the product solve the visitor’s problem? | A visitor can make a safe choice without coaching. | [Interview and scope](lessons/problem.md) |
| Can I explain what I delegated? | A brief, a boundary, and one occasion when I redirected or stopped work. | [Agent brief](lessons/brief.md) |
| Did the behavior change for the right reason? | A failing example, a passing example, and a fresh input that changes the expected result. | [Follow the data](lessons/follow-data.md) |
| Would I trust the release? | A checked handoff, a privacy decision, and a demonstration of how to restore a working version. | [Release](lessons/release.md) |
| Can I adapt the product? | A change for optional donations that leaves the original cases working. | [Ownership](lessons/ownership.md) |

If a critical check fails, hold the release. Record the reason and the smallest next check. The product is finished when the issue is resolved and someone else can use the result.

## Can I apply this to a different product?

Revisit [the studio case](lessons/studio.md). Explain why the report can look right while using stale information, identify who should be on the shortlist, and distinguish permission to recommend a contact from permission to send a message. The optional [offline checks](labs/studio/README.md) give you a way to challenge the proposed repair.

## My independent product

Keep private evidence outside the public project. For each entry, record a version and one observation. Mark a missing trial as open.

- [ ] I observed a task and wrote a [brief](toolkit/brief.md) for my own product.
- [ ] I traced one value and reviewed an agent’s change.
- [ ] Another person tried the delivered version. I recorded what needed a hint.
- [ ] A fresh session resumed from my [handoff](toolkit/handoff.md).
- [ ] I checked an unexpected change and an original behavior.
- [ ] I reproduced a failure in a copy, restored a known version and checked it.
- [ ] A reviewer used the [evidence sheet](toolkit/review.md). I recorded their decision and any open questions.

[Return to the course map](CURRICULUM.md)
