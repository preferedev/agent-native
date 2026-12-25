# Why did one lookup cost three times?

[Course map](../CURRICULUM.md) · [Previous lesson](context.md)

Your agent reads a policy collection once. You ask one follow-up and request a handoff. The activity log shows a single search, yet the usage report includes far more input than the file contains.

Start by distinguishing a tool call from a model call. A tool can fetch a document once. The agent can include that document in several requests to the model.

## What counts as history?

Imagine three calls about extending a camera loan. The first receives a task, a question and some policy text. The second receives that material again, plus the first reply and a follow-up. The third also receives the second reply and the request for a handoff.

An agent might cache, shorten or omit earlier material. To see what happens when it keeps everything, we constructed those three inputs and measured their lengths with a tokenizer. Only the first lookup changed. The example replies stayed fixed.

| Material from the first lookup | Call 1 | Call 2 | Call 3 | Total input |
| --- | ---: | ---: | ---: | ---: |
| All eight records | 284 | 302 | 323 | 909 |
| Current camera records | 192 | 210 | 231 | 633 |
| The extension policy, with its metadata | 55 | 73 | 94 | 222 |
| Just the letter D | 26 | 45 | 66 | 137 |

[Reproduce the counts](../cases/context/README.md) · [Read the original policy collection](../cases/search/policies.json)

In the first call, selecting one passage removes 229 tokens compared with sending the whole collection. The gap stays at 229 for each call. Across three calls it becomes 687. If you look only at the search log, you miss two of those copies.

## The cheapest version makes an unsupported claim

D is the correct record. Why pay for the words if we already know its ID?

<details>
<summary>Inspect the first answer</summary>

The scripted answer says that approval is required before the due date. The letter D contains none of that information. A reader with no access to the collection cannot check the claim. In a live system you would need to supply the passage, fetch it with another tool, or leave the question unanswered.

The single passage looks attractive because we already knew which one to choose. Selecting it correctly has its own cost and failure modes. [The search experiment](search-trial.md) shows what happens when the wrong department wins.

</details>

## The context limit and the bill answer different questions

The *context window* constrains a model call. Check how the provider accounts for the prompt, generated output and any additional reasoning tokens. If you need a long answer, leave room for it. A call can reach a limit even when the monthly budget is barely used.

A *usage report* counts activity across calls. In the first row, the largest input contains 323 tokens. All three inputs together contain 909. You would use the first number to reason about fitting one of these inputs, and the second to begin a cost estimate.

Suppose ordinary input costs $2 per million tokens. At that illustrative rate, the 687-token difference would save about $0.0014 per three-call sequence before lookup costs. A retry, a slow search service or an incorrect answer could matter more. We measured token counts, not a provider invoice.

## What prompt caching changes

Some services reuse computation for a matching beginning of a request, called a *prefix*. Stable instructions placed before changing details may qualify. Providers set their own minimum lengths, pricing, expiration rules and usage fields. The small example above may qualify for no discount at all.

Two things can be true at once. The model can still receive the same text as context, and the provider can charge a different rate for reusing it. A cache hit does not decide whether the policy is still in force.

Before changing how you prompt, check what your tool actually reports. Does the input total already include cached reads? Does it list a separate write charge? Is this a subscription with a usage allowance? Preserve the units. A missing cost field means the dollar amount is unknown.

## Decide where to intervene

If a tool returns a full catalog for a one-record question, ask for the relevant fields and the source revision. If the agent needs the whole catalog to audit contradictions, the same large read could be justified. If it repeats the same failed search, inspect the query and the tool’s return value before buying another attempt.

Save one representative run with the [comparison sheet](../toolkit/trials.md). The outcome worth comparing is a verified answer or change. A cheaper run that loses the governing rule has failed the task.

[Anthropic on context management](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) · [Prompt cache mechanics](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) · [Designing smaller tool responses](https://www.anthropic.com/engineering/writing-tools-for-agents)

[Next lesson · How much access does this task need?](tools.md)
