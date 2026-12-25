![](../assets/lessons/evaluation.png)

# Would you switch to the model with 98% accuracy?

[Course map](../CURRICULUM.md) · [Previous lesson](decode-a-launch.md)

You have one afternoon to decide which system will review the marketplace’s listings. An agent has run two versions against the same 100 descriptions. A person checked the answers beforehand. Ten events qualify as free. The other ninety require payment.

The report puts A first, with 98 correct answers. B gets 96. What could make B the better choice?

## Open the errors

Here are the complete counts for this fictional comparison. Both systems must choose between publishing the Free label and withholding it.

| Outcome | A | B |
| --- | ---: | ---: |
| Correctly published a free event | 10 | 6 |
| Published a paid event as free | 2 | 0 |
| Withheld a genuinely free event | 0 | 4 |
| Correctly withheld a paid event | 88 | 90 |

A gives visitors more options. Two of its twelve recommendations break the promise. B shows only six events. All six really are free.

![A published 12 recommendations, including two paid events. B published six, all free, and missed four.](../assets/figures/evaluation.png)

Two useful questions have technical names.

**Precision** asks how much a visitor can trust the recommendations. For A, ten of twelve published labels are correct, about 83%. For B, six of six are correct on this sample.

**Recall** asks how many real opportunities visitors can find. A finds ten of ten. B finds six of ten.

A visitor who spends an hour on a bus to discover a mandatory fee might prefer B. An internal researcher looking for candidates to inspect might prefer A. Same models, same results, different decision. Overall accuracy hides that distinction. A system that withheld every event would score 90% and show an empty page.

## Put a price on a mistake

Suppose the team judges one false promise to be as costly as five missed opportunities. A incurs ten units of harm for its two false promises. B incurs four for the four events it missed.

The weight of five is a policy assumption. You can see exactly where the choice changes. At two missed opportunities per false promise, the two systems tie. Below two, A wins under this rule. Above two, B wins.

You may lack enough evidence to pick a weight. The team could instead require staff review before publishing any uncertain case. That creates a new quantity to measure. Can staff keep up with the review queue?

## A small test can eliminate a candidate

Six successful recommendations give very little evidence about rare failures. Before replacing a live model, separate the examples you used to improve the instructions from the ones used to judge the final candidate. Include unfamiliar wording, missing fields, different currencies, and records in the languages your visitors encounter. Have a person resolve disagreements over the intended answer.

A useful comparison also keeps the surrounding system stable. Changing the model, tools, prompt, and available files at once can improve the product. It leaves you unable to tell which change did the work.

For a coding agent, translate the same reasoning into a realistic task. A *trial* is one attempt from a clean copy. Repeat important tasks because even the same model can take different paths. Log each attempt, including abandoned runs. Record the agent version, model, permission settings, and budget.

## The difference between an answer and an outcome

Imagine a candidate fixes July’s calendar export and says all tests pass. Three different reviewers could grade it.

- A text reviewer likes the explanation.
- A test runner confirms the existing January test passes.
- A product check opens a new July event at a different time and compares the export with the venue clock.

Only the third check challenges the specific failure. Even it would miss a patch that rewrites unrelated data. Review the permitted scope separately. A patch that publishes private records has failed regardless of how fast it ran.

When both candidates pass, compare cost per accepted result. In an illustrative run, ten attempts at $0.10 with two accepted fixes cost $0.50 per accepted fix. Ten at $0.20 with eight accepted fixes cost $0.25 each. Include the time you spent rescuing runs if that time changes your choice.

You now have a way to read a model launch. Find the question the score answers. Decide whether that question resembles the one you’re paying to solve.

[Try a model comparison on the calendar bug](../field-notes/2026-12-25.md) · [Google on precision and recall](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall) · [How Anthropic evaluates agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)

[Next lesson · The cheapest message can start an expensive run](brief.md)
