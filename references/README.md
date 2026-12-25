# Sources and further practice

[Course map](../CURRICULUM.md) · [Model news and a comparison exercise](../field-notes/2026-12-25.md)

Start with a decision in the course. Use these sources to check a claim, hear a practitioner explain a mistake, or try a harder exercise. You can finish the core lessons without buying a book or watching a full talk.

## Experiments you can inspect

The [case library](../cases/README.md) links the test inputs and observations to each decision. The [cache experiment](../cases/cache.cjs) compares a browser’s response with requests recorded at the service. See [HTTP caching, section 4.2](https://www.rfc-editor.org/rfc/rfc9111.html#section-4.2) for freshness and [MDN on request modes](https://developer.mozilla.org/en-US/docs/Web/API/Request/cache) for the difference between bypassing and updating a stored response.

The [print desk experiment](../lessons/handoff.md) separates an arithmetic mistake from a stale interface. [MDN on number inputs](https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/valueAsNumber) explains why a blank field needs its own check. [W3C on form feedback](https://www.w3.org/WAI/tutorials/forms/notifications/) covers how to communicate corrections.

The [campus policy search](../cases/search/README.md) uses an original fictional collection. Compare the [original retrieval paper](https://arxiv.org/abs/2005.11401) with the [MiniLM model card](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2). Our experiment stops at retrieval. The [token counts](../cases/context/README.md) use that collection in fixed inputs. Only the tokenizer ran in the counting experiment.

For an example with identical model inputs, [compare the full and truncated policies](../lessons/modelcard.md). For a disagreement after an agent handoff, [compare the corrected export](../lessons/reconcile.md). The model trial uses local weights. The handoff uses authored files and asks you to bring your own agent.

The [equipment desk](../labs/equipment/README.md) separates a browser simulation from a real SQLite race. Three other database experiments trace [index choices](../lessons/query.md), [old and new readers](../lessons/migration.md), and [recovery from a snapshot](../lessons/restore.md). The latter two draw on [Stripe’s online migrations](https://stripe.com/blog/online-migrations) and [GitLab’s database incident](https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/). Each lesson identifies the differences between the demonstration and a live service.

## Talks with transcripts

Each link starts near the relevant discussion. The transcripts live with their publishers. The exercises here apply the speaker’s ideas to a different project.

| Watch | What to listen for | Try it |
| --- | --- | --- |
| Lauren Tan, [All Code Is Slop (Except Mine), 4:19](https://www.youtube.com/watch?v=O_zcc6Xl12g&t=259s) · [AI Engineer transcript](https://ai.engineer/talks/O_zcc6Xl12g-all-code-is-slop-except-mine.md) | How a workaround becomes the pattern an agent copies. At 7:27 she gives a concrete example involving timers. | [Review a fee rule before it spreads](../lessons/review.md) |
| Lydia Hallie, [Rethinking Claude Code Best Practices, 3:14](https://www.youtube.com/watch?v=vlfCjWuv4es&t=194s) · [AI Engineer transcript](https://ai.engineer/talks/vlfCjWuv4es-rethinking-claude-code-best-practices.md) | Which project knowledge an agent would struggle to discover. At 5:32 she turns to permissions and verification. | [Choose what belongs in shared instructions](../lessons/delegate.md) |
| Gustaf Alströmer, [How to talk to users, 5:58](https://www.youtube.com/watch?v=z1iF1c8w5Lg&t=358s) · [YC transcript](https://www.ycombinator.com/library/Iq-how-to-talk-to-users) | How to conduct an interview. At 14:37 the discussion moves to testing a prototype. | [Give a visitor a task without giving away the controls](../lessons/problem.md) |
| Shawn Wang, [No More Slop, 1:52](https://www.youtube.com/watch?v=IoiHI7p12Ao&t=112s) · [AI Engineer transcript](https://ai.engineer/talks/IoiHI7p12Ao-no-more-slop-swyx.md) | Evaluate the quality of a result regardless of who wrote it. | Hide the author of two briefs. Predict which one would catch the hidden fee. [Compare with the worked example](../lessons/brief.md). |

For new talks, browse [AI Engineer on YouTube](https://www.youtube.com/@aiDotEngineer), the [AI Engineer transcript library](https://ai.engineer/talks), or [Y Combinator on YouTube](https://www.youtube.com/@ycombinator). Look for a claim you can check on your project. Save the date and timestamp alongside your result.

## Open courses and repositories

- [AI Engineering from Scratch](https://github.com/rohitg00/ai-engineering-from-scratch) pairs explanations with implementations and reusable outputs. Try one of its agent lessons after [tracing a tool call](../lessons/model-agent.md).
- [30 Days of Python, dictionaries](https://github.com/Asabeneh/30-Days-Of-Python/blob/master/08_Day_Dictionaries/08_dictionaries.md) shows how Python looks up and changes named values. Find one operation that explains the [missing fee](../lessons/follow-data.md). The syntax is optional.
- [Hugging Face Agents Course](https://huggingface.co/learn/agents-course/en/unit1/agent-steps-and-structure) explains the agent loop. Trace a tool result that should change the agent’s next action. [Course repository](https://github.com/huggingface/agents-course).
- [MIT’s Missing Semester, version control](https://missing.csail.mit.edu/2020/version-control/) explains snapshots and history. Use it when the [checkpoint exercise](../lessons/checkpoint.md) raises questions about branches. [Course repository](https://github.com/missing-semester/missing-semester).

[MIT’s agentic coding lecture](https://missing.csail.mit.edu/2026/agentic-coding/) explains how a coding environment manages tools and context. Compare a repeated search in the [activity trace](../lessons/agent-run.md) with a test after an edit. [Git and version control](https://missing.csail.mit.edu/2026/version-control/) explains what the [merge replay](../cases/merge.py) combines.

## Research behind the practice tasks

- [Anthropic’s study of coding assistants and learning](https://www.anthropic.com/research/AI-assistance-coding-skills) measured developers learning an unfamiliar library. It motivates asking for an explanation before accepting a patch. It did not evaluate beginner outcomes in this course.
- [Cloudflare’s July 2019 incident report](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/) describes deployment scope, performance, and recovery. The [board outage](../lessons/ownership.md) is a separate fictional exercise.
- [Anthropic’s multi-agent research report](https://www.anthropic.com/engineering/multi-agent-research-system) describes where independent searches helped and how much extra work they required. Its results concern that system. A small coding project has different trade-offs.
- [GOV.UK usability research](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing), [W3C form labels](https://www.w3.org/WAI/tutorials/forms/labels/), and [W3C reflow guidance](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) support the [hands-on design review](../lessons/design.md).
- The [calendar lab](../labs/calendar/README.md) and [event board](../labs/board/README.md) use original fictional data. They let you reproduce a failure yourself. Lesson examples of agent activity and token bills are illustrative.

## Selected book references

- Rob Fitzpatrick, *The Mom Test*, chapters 1 and 2. The [interview exercise](../lessons/problem.md) asks about a recent choice and a workaround someone already uses.
- Chip Huyen, *AI Engineering*, chapters 5 and 6, especially the section on agent failure modes and evaluation. In the [first lesson](../lessons/hour-late.md), distinguish a poor plan from a missing check.
- John Ousterhout, *A Philosophy of Software Design*, second edition, chapters 2, 5, and 11. [Compare two designs](../lessons/review.md) by counting the places a future change would touch.
- Martin Kleppmann and Chris Riccomini, *Designing Data-Intensive Applications*, second edition, chapter 8 on transactions, lost updates, and conditional writes. [Trace overlapping reservations](../lessons/last-seat.md).
- Julie Dirksen, *Design for How People Learn*, second edition, chapter 4. The course revisits a decision in a changed setting. Try the [optional donation case](../lessons/ownership.md) without looking up your first answer.
- Bookey’s summary of *Refactoring UI* by Adam Wathan and Steve Schoger, sections on hierarchy and spacing, provided secondary background for [the design exercise](../lessons/design.md). The accessibility checks use W3C sources.

## Technical references for the studio case

- [GOV.UK on acceptance criteria](https://www.gov.uk/service-manual/agile-delivery/writing-user-stories) informs the [report specification](../lessons/spec.md). The cutoff time, policy, and invoices are fictional.
- [Google on evaluating classifiers](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall) and [Anthropic on evaluating agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) explain different ways to interpret an evaluation. The [100-listing comparison](../lessons/evaluation.md) uses constructed counts.
- [PostgreSQL’s constraint documentation](https://www.postgresql.org/docs/current/ddl-constraints.html) describes the database guarantees discussed in [the architecture lesson](../lessons/architecture.md).
- [AWS on transactional outboxes](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html) and [Stripe’s idempotency contract](https://docs.stripe.com/api/idempotent_requests) illustrate why a [delivery retry](../lessons/delivery.md) needs a business identity.
- [Google’s Site Reliability Engineering book](https://sre.google/sre-book/monitoring-distributed-systems/) and [workbook](https://sre.google/workbook/canarying-releases/) inform the [monitoring case](../lessons/signals.md). The example measurements describe a hypothetical service.
