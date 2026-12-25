# Can you afford a second attempt?

[Course map](../CURRICULUM.md) · [Previous lesson](evaluation.md)

A team wants one agent to propose three page layouts. Another team wants an agent to classify every invoice before the staff arrive. A model solves the task three times out of four. Is that enough?

The layout team can inspect alternatives and keep one. The billing team needs to know how often an incorrect result reaches a reviewer. The same success rate means different things in the two workflows.

## Three chances to get one answer

Assume each attempt succeeds with probability 0.75 and the attempts are independent. These numbers describe a hypothetical system.

For the layout team, the chance of three failures is 0.25 × 0.25 × 0.25, about 1.6%. The chance of at least one success is about 98.4%. In evaluations you may see **pass@3** for the probability of at least one success in three tries.

For three consecutive decisions that all have to be correct, multiply 0.75 × 0.75 × 0.75. That gives about 42.2%. Some agent evaluations call this **pass^3**.

Both calculations assume you can recognize a successful result. If an agent presents three proposed fixes and you choose the most persuasive explanation, a working fix hidden among them may never reach the product.

## Why retries can disappoint

Imagine the agent reads a retired policy. It writes a confident reply. You ask it to try again without changing the evidence. It reads the same retired policy and writes a different sentence with the same mistake.

The two attempts share a cause of failure. Independence was a convenient assumption for the arithmetic. In this example the better investment is to correct the source selection and test a valid exception.

A second agent can make the same mistake. A reviewer given only the first agent’s explanation may inherit the original assumption. Give the reviewer the request and the source material. Ask for the expected result before showing the proposed change.

## Choose a setup with incomplete evidence

Two candidates work on the same four fictional repairs. Each gets one fresh attempt per task. These figures are for a decision exercise.

| Result | Setup A | Setup B |
| --- | ---: | ---: |
| Repairs that pass the supplied checks | 4 | 3 |
| Repairs that also pass a new input | 3 | 3 |
| Of those, repairs within the allowed scope | 2 | 3 |
| Total charge for all four attempts | $0.80 | $1.50 |
| Active human review time across the attempts | 24 minutes | 9 minutes |

Which setup had the lower cost per accepted repair? Which would you try on a larger sample?

<details>
<summary>Separate the two budgets</summary>

A cost $0.40 per accepted repair. B cost $0.50. A required 12 minutes of active review per accepted repair. B required three. If attention is scarce, B saved nine minutes per accepted repair for ten cents more in this sample.

Ask what the scope violation was. An extra formatting change and an unauthorized upload have very different consequences. A serious violation can disqualify a workflow until its permissions change. Four tasks provide little evidence about the next hundred.

</details>

## Design a useful first comparison

Take one routine change and one failure you have seen before. Write the release rule before opening the assistant. Keep one input outside the agent’s workspace. Decide when you will stop an attempt. Use a copy with no live side effects.

Change one thing if you want to explain why the outcome changed. When one environment gives its model a browser and another supplies only file access, you can still compare the products as purchased. Attribute any difference to the complete setups until you isolate the cause.

Record unsuccessful attempts, waiting time, human review, hints and cost. Repeat across different tasks before making a broad recommendation. If the first comparison exposes a serious permission problem, fix that before repeating the run.

[Use the trial sheet](../toolkit/trials.md) · [Anthropic’s definitions of agent evaluation metrics](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)

[Next lesson · The cheapest message can start an expensive run](brief.md)
