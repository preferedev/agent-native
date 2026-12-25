# All the calculations pass. Why is the tray short?

[Course map](../CURRICULUM.md) · [Previous lesson](verification.md)

The first agent built the [print desk](../labs/print-desk/README.md). You have a fresh session, a working copy and one message from the operator.

> I asked for three copies of seven pages. I switched to single-sided, loaded the amount on screen and ran out of paper.

The previous agent left a report saying all 17 calculation checks passed. A new agent proposes rewriting the rounding rule.

**What would you ask it to observe before it edits anything?**

## Reconstruct the sequence

The order matters. Try this on your copy, or use the observations from our test below. Your version might already handle the change.

1. Enter seven pages and three copies. Choose double-sided and calculate.
2. Use the keyboard to change the mode to single-sided. Pause before doing anything else.
3. Read the result. Then calculate again.

<details>
<summary>Open the browser observations</summary>

We ran two forms against the same calculation. In the first form only the Calculate action updated the answer. The second also cleared the answer whenever an input changed.

| Action | First form | Second form |
| --- | --- | --- |
| Calculate double-sided | 12 sheets | 12 sheets |
| Switch to single-sided | 12 sheets | No estimate |
| Calculate again | 21 sheets | 21 sheets |
| Clear the page count | 21 sheets | A correction message |

The first form left a true answer to an earlier question on screen. The operator saw a current mode next to an old estimate. Either a blank result until the next calculation or an immediate update to 21 sheets would satisfy the shop’s rule.

</details>

## Decide what the agent needs

An *event* is a signal the browser sends when something happens. The form can respond to a submission and also to edits in its fields. The calculation works whenever it gets the new inputs. Between those calls, the old result is just text on the page. It stays there until something changes it.

Compare two requests.

> Fix the sheet count. The function probably rounds wrong.

> On a disposable copy, reproduce seven pages and three copies. Calculate double-sided, then switch to single-sided without submitting again. Record the mode and result at each step. If the old answer remains, inspect which events update the result. Leave the calculation and the independent checks alone. Stop after the diagnosis.

The second sets a limit on the investigation. If the new agent cannot reproduce the symptom, have it identify the copy it opened and what it actually saw. Preserve a working implementation.

## Hand the issue to a fresh session

Give a new agent the relevant files and your account of the problem. Keep your earlier chat closed. Include a way to identify the version. A folder name and the exact sample order are enough for a local rehearsal.

If you reproduced the defect, let the agent propose a repair. Decide whether the operator needs immediate updates or an explicit calculation. A fast local count can update with every valid change. A quote that contacts a paid external service might justify a deliberate Calculate action. In both designs an old estimate needs to disappear when the inputs no longer match.

Ask the agent to demonstrate a second sequence starting with single-sided printing. Change the number of copies this time. Check a blank field too. If the existing page already behaves correctly, keep it and record why the proposed rewrite would waste work.

## What we measured

We ran the [original check page](../labs/print-desk/check.html) in Chromium 155 on Linux in a 320-pixel viewport. We used disposable local scripts, the same input validation, and two double-sided calculations. You can repeat the comparison by asking an agent to change only that expression in a test copy.

| Rule | Checks passed | Failed orders, given as pages per copy and copies |
| --- | ---: | --- |
| Round up after combining all copies | 14 of 17 | 3 and 2, 1 and 7, 999 and 1,000 |
| Round up each copy before multiplying | 17 of 17 | None in this set |

Both forms in the earlier table used the second rule. We changed only whether the form responded to edits. The test counted displayed text after keyboard actions. We did not observe a real print operator, measure model performance or establish that every browser behaves identically.

A future investigation could start with a different symptom. If you see the wrong answer even after a fresh calculation, inspect the values crossing the [function interface](sheets.md). That observation changes which files you should let an agent edit.

[MDN on input events](https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event) · [W3C on form feedback](https://www.w3.org/WAI/tutorials/forms/notifications/) · [Save a handoff](context.md)

[Next lesson · Eight seconds for three answers](waiting.md)
