![](../assets/lessons/brief.png)

# The cheapest message can start an expensive run

[Course map](../CURRICULUM.md) · [Previous lesson](evaluation.md)

“Make the events app better” fits on one line. Your agent reads the whole project, installs a map library, and rewrites the homepage. It still lists a paid workshop under Free.

Where would you intervene?

## Choose what the agent needs

The model’s *context* is the material it can use while responding. A tool result, an old discussion, and an example all take up space. The *context window* limits how much fits. A long history can also make a small detail harder to find.

You have the following material. Pick the smallest useful starting set for the free filter.

- A visitor's private chat history and phone number.
- The rule for mandatory costs and a counterexample.
- The names of the three files in the working copy.
- A transcript of a failed attempt to build a map.
- A description of how the existing area selector should behave.

<details>
<summary>One brief that leaves room for the agent to work</summary>

> In my copy of the board, let visitors show events where entry and required materials are both confirmed zero. Sketch night has free entry but costs $30. It must stay out. Keep area filtering and make Clear filters reset both controls. Inspect index.html, events.js, and board.js. Explain your plan before editing. Keep the sample records unchanged. Ask before adding dependencies or publishing.

The private chat adds risk. The map transcript solves a different problem. The agent can read the current files itself if you granted access. If it cannot, give it the relevant excerpts.

</details>

## Spend effort where the answer could change

Consider three requests for the same project.

**Rename a button.** “Change the visible label from Clear to Clear filters. Keep its behavior.” A plan and three independent reviews would probably cost more than the edit. A quick keyboard check can confirm the button still works.

**Change eligibility.** “Only show events with no required fees.” The difficult work is agreeing on the cases. An extra turn spent clarifying unknown costs prevents a plausible but misleading solution.

**Add paid reservations.** The agent needs to understand what happens when confirmation arrives late, a seat disappears, or a visitor presses twice. Ask for a design review before committing to an implementation. Involve someone with relevant experience before taking real payments.

The shortest brief is appropriate for the first task. The third task can justify a longer planning session even if both requests fit in one sentence.

## Compare two bills

These are fictional totals across all calls. For this exercise, input costs $2 per million tokens and output costs $10 per million. Ignore caching, tool charges, and subscriptions.

| Run | Input | Output | Result |
| --- | --- | --- | --- |
| Repeated broad edits | 60,000 | 8,000 | Paid materials slip through |
| Inspect, change, check | 12,000 | 3,000 | Passes the four example cases |

**How much did each run cost? Would you pay for another check?**

<details>
<summary>Work through the bill</summary>

The broad run costs $0.12 for input plus $0.08 for output, or $0.20. The focused run costs $0.024 plus $0.03, or $0.054. Your actual provider may bill differently. Compare the usage report for the whole task, including retries.

I would spend a little more to change the unknown fee to zero in a test copy. A solution that always returns Poetry circle when all areas are selected would pass the original free filter example.

</details>

[Try the same bug with two models or two briefs](../field-notes/2026-12-25.md) if you want to measure a real run.

## Know when to stop

A second attempt edits the label but never touches the filter. Stop the run. Ask the agent to identify the exact condition that decides which events appear. If the conversation contains obsolete instructions, restart with the working files, the failing example, and your constraints. If the task is a spelling correction, a short request and a quick check may be enough.

If you’re following the project, you can reuse the example brief. The [checkpoint lesson](checkpoint.md) shows how to save a working version before authorizing edits.

[Context management in practice](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) · [Codex guidance on task context](https://developers.openai.com/codex/learn/best-practices/)

[Next lesson · The second session forgot why](context.md)
