# Course map

[First lesson](lessons/hour-late.md) · [Optional notebook](PROGRESS.md) · [Case library](cases/README.md) · [Toolkit](toolkit/README.md) · [Sources](references/README.md)

Start at the first lesson or choose a project. You can read the worked examples without installing software. Use [the setup guide](START.md) when you want to run one.

- **Learn the ecosystem.** Trace [a coding agent](lessons/model-agent.md), [a model launch](lessons/decode-a-launch.md) and [the services behind an app](references/ecosystem.md).
- **Start with a blank folder.** Open a [first session](lessons/first-session.md), [build a print tool](lessons/sheets.md), then [investigate a stale result](lessons/handoff.md).
- **Try a design review.** Compare [two camera listings](lessons/pickup.md), follow [keyboard focus](lessons/focus.md), then try [two simultaneous holds](lessons/claims.md).
- **Improve an existing product.** Start at [the checkpoint](lessons/checkpoint.md), then [review the design](lessons/design.md), [release](lessons/release.md), and [recover](lessons/ownership.md).
- **Build your own product.** Start with an [independent brief](lessons/own-brief.md) and find a [reviewer](toolkit/review.md).
- **Review someone else’s work.** Read the [studio policy](lessons/spec.md) before [auditing a billing report](lessons/studio.md). Practice an [independent review](cases/review.md).

**Concept** lessons explain how a system works. **Decision** lessons put you in the reviewer’s seat. **Investigation** lessons ask you to explain a failure using evidence. **Hands-on** lessons let you change and verify a working product.

## 01 · Product judgment

Work out what the person actually needs and how much authority the agent should have.

| Lesson | Format | Focus |
| --- | --- | --- |
| [The tests passed. You missed the show.](lessons/hour-late.md) | Decision | Find the first wrong value before approving a rewrite. |
| [Would you build the map?](lessons/problem.md) | Decision | Use evidence from a visitor to reject a plausible feature. |
| [What would make you abandon the feature?](lessons/evidence.md) | Decision | Separate observations from assumptions and choose a cheaper way to test a proposal. |
| [A specification that survives the first exception](lessons/spec.md) | Decision | Turn an ambiguous billing request into a specification with limits. |

## 02 · Models and evidence

Understand the difference between predicting an answer, looking up a fact, and running an action.

| Lesson | Format | Focus |
| --- | --- | --- |
| [Did it open the file?](lessons/model-agent.md) | Concept | Identify what the model, tools, and workspace each contributed. |
| [What a model learns from examples](lessons/learning.md) | Concept | Choose between a rule, better data, examples, and training. |
| [Why did it finish the sentence that way?](lessons/next-token.md) | Concept | Explain why a plausible answer can invent an exception. |
| [Which policy did the model receive?](lessons/retrieval.md) | Concept | Follow a policy through search, selection, and generation. |
| [What if none of the search results answer the question?](lessons/search-trial.md) | Investigation | Compare keyword and embedding search, including an unanswerable question. |
| [Who actually gets the recording?](lessons/decode-a-launch.md) | Concept | Trace a model across GitHub, Hugging Face, Replicate, and YC. |
| [Can the model see the word “never”?](lessons/modelcard.md) | Investigation | Read a model card, trace usage rights, and reproduce the loss of a decisive word. |
| [Would you switch to the model with 98% accuracy?](lessons/evaluation.md) | Decision | Read the errors behind a score and compare the cost of accepted work. |
| [Can you afford a second attempt?](lessons/trials.md) | Decision | Choose between repeated attempts, consistent performance, and review cost. |

## 03 · Directing agents

Keep control of the work when sessions get long, tools can act, and different agents disagree.

| Lesson | Format | Focus |
| --- | --- | --- |
| [The cheapest message can start an expensive run](lessons/brief.md) | Decision | Choose the context, budget, and stopping point for a change. |
| [What can your agent see?](lessons/first-session.md) | Hands-on | Open an empty workspace and verify a local edit. |
| [When should you interrupt an agent?](lessons/agent-run.md) | Investigation | Decide which tool call changed the evidence and when to stop. |
| [One corrected file changes the verdict](lessons/reconcile.md) | Hands-on | Redirect an investigation and challenge a fresh session with changed evidence. |
| [The second session forgot why](lessons/context.md) | Concept | Decide which information belongs in a chat, a file, or a test. |
| [Why did one lookup cost three times?](lessons/context-cost.md) | Investigation | Measure repeated input and identify what a cheaper request leaves out. |
| [How much access does this task need?](lessons/tools.md) | Decision | Separate a procedure from the permissions it needs. |
| [What happens when you connect a tool?](lessons/connectors.md) | Concept | Follow one lookup across the host, connector, service and final answer. |
| [Should an agent run the desk every morning?](lessons/workflow.md) | Decision | Choose which steps an agent may plan and which should run the same way every time. |
| [One agent or three?](lessons/delegate.md) | Decision | Recognize work that can proceed independently. |
| [Both branches passed. What did the merge break?](lessons/combined-change.md) | Investigation | Reproduce a clean Git merge that breaks a shared business rule. |

## 04 · Software fundamentals

Follow a fact through a working product, then decide how much infrastructure the product needs.

| Lesson | Format | Focus |
| --- | --- | --- |
| [Is an unknown price free?](lessons/follow-data.md) | Concept | Read a record and follow it through state, conditions, and display. |
| [Why is the page empty?](lessons/page.md) | Investigation | Locate a missing script, a missing stylesheet, and a wrong working copy. |
| [Why did Reset remember the hold?](lessons/state.md) | Concept | Read a short JavaScript change and predict which record survives a reset. |
| [Where did the save go?](lessons/request.md) | Concept | Locate a stale value in a browser, a response, or a published revision. |
| [When does a file stop being enough?](lessons/architecture.md) | Decision | Compare static files, databases, indexes, and shared writes. |
| [What does one row mean?](lessons/schema.md) | Decision | Translate a lending policy into relationships and predict which writes to reject. |
| [Does showing twenty rows make the search cheap?](lessons/query.md) | Investigation | Read a query plan and weigh faster lookups against extra storage and maintenance. |
| [Who pays when nobody opens the app?](lessons/costs.md) | Decision | Trace a hosted product from its domain to the services that bill for it. |
| [Can you get back to the working version?](lessons/checkpoint.md) | Hands-on | Save a working version, inspect a diff, and undo an edit. |
| [What did the install change?](lessons/packages.md) | Investigation | Inspect a real manifest and lockfile, then catch a test of yesterday’s build. |
| [Three pages, two copies, how many sheets?](lessons/sheets.md) | Hands-on | Turn a print order into a function contract and test it independently. |

## 05 · Design and engineering review

Judge the screen, the implementation, and the evidence offered for each.

| Lesson | Format | Focus |
| --- | --- | --- |
| [Which price will they remember?](lessons/hierarchy.md) | Concept | See how type and spacing can change the apparent price. |
| [Which camera would you take home?](lessons/pickup.md) | Hands-on | Compare two layouts for the same records and defend a visual change. |
| [A visitor has one hand free](lessons/design.md) | Hands-on | Watch a visitor use the board and check the controls. |
| [Where did the button go?](lessons/focus.md) | Investigation | Follow focus, feedback, and repeated input through a failed hold. |
| [Which change would you merge?](lessons/review.md) | Decision | Predict how a new fee will affect two competing designs. |
| [All 42 tests passed. Which risk is left?](lessons/verification.md) | Decision | Choose a check that will catch the actual failure. |
| [All the calculations pass. Why is the tray short?](lessons/handoff.md) | Investigation | Reproduce a stale estimate and hand the evidence to a new agent. |

## 06 · Reliability and access

Reason about overlapping work, shared data, missing replies, and who can act.

| Lesson | Format | Focus |
| --- | --- | --- |
| [Eight seconds for three answers](lessons/waiting.md) | Concept | Distinguish independent waits from real dependencies. |
| [The right neighborhood, the wrong events](lessons/replies.md) | Investigation | Separate an empty result from an invalid response and a late reply. |
| [Who gets the last seat?](lessons/last-seat.md) | Concept | Understand why two bookings can succeed for one seat. |
| [Two confirmations, one camera](lessons/claims.md) | Investigation | Compare confirmations with the final record under two competing writes. |
| [The email was sent. The request timed out.](lessons/delivery.md) | Concept | Handle an operation that may have succeeded before a timeout. |
| [The draft is hidden. Who can read it?](lessons/permissions.md) | Decision | Identify the privacy failure hidden by a correct-looking interface. |
| [Why does the desk still have my ID?](lessons/lifecycle.md) | Decision | Trace a piece of personal information through logs, exports, deletion, and recovery. |

## 07 · Release and ownership

Deliver the product, recognize failures, and take responsibility for a second system.

| Lesson | Format | Focus |
| --- | --- | --- |
| [What are you willing to put online?](lessons/release.md) | Hands-on | Hand off a checked version and confirm that someone else can use it. |
| [Is this preview safe to try?](lessons/preview.md) | Decision | Review a pull request, check the build, and identify what a preview can change. |
| [The new cover is live. Why do I still see the old one?](lessons/stale-release.md) | Investigation | Distinguish a cached response from a missing or outdated release. |
| [The dashboard is green. Customers disagree.](lessons/signals.md) | Concept | Distinguish a healthy request from a trustworthy report. |
| [The old release no longer starts](lessons/migration.md) | Investigation | Run old and new code against one database before promising rollback. |
| [A good release breaks on Friday](lessons/ownership.md) | Hands-on | Rehearse recovery and adapt a live feature to a change. |
| [The backup worked. Can the desk reopen?](lessons/restore.md) | Investigation | Restore a real snapshot and reconcile a missing hold and a canceled ticket. |
| [Would you authorize Friday’s reminders?](lessons/studio.md) | Decision | Audit the studio report, direct a repair, and set a release boundary. |

## 08 · Independent project

Start with a problem from someone outside the course. Build and deliver a small product, then take a change request without relying on your original conversation.

| Lesson | Format | Focus |
| --- | --- | --- |
| [What will you build without a starter?](lessons/own-brief.md) | Hands-on | Discover a recurring task and define an independent product. |
| [Give someone the controls](lessons/first-release.md) | Hands-on | Direct an agent, observe someone using the result, and deliver a reviewed version. |
| [Take the next request without starting over](lessons/next-release.md) | Hands-on | Respond to a new constraint, recover a working copy, and defend a release decision. |

[Working brief](toolkit/brief.md) · [Session handoff](toolkit/handoff.md) · [Independent review](toolkit/review.md) · [Model comparison](field-notes/2026-12-25.md)
