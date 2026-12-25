# Which change would you merge?

[Course map](../CURRICULUM.md) · [Previous lesson](focus.md)

An organizer adds a mandatory booking fee. Your job is to keep the cost label and the free filter consistent. The agent offers two approaches.

**A.** Add the fee to the price label. Update the free filter separately. When the calendar export arrives, add the same calculation there too.

**B.** Give the board one function that answers “What is the required total, if we know it?” Let the label and the filter use that answer.

Which approach would you choose? Predict which files or rules you would revisit if organizers could also charge a mandatory rental fee.

<details>
<summary>Compare the maintenance cost</summary>

A can work today. Each new fee requires you to remember every place that calculates a total. One missed edit could advertise a paid event as free.

With B the total is calculated in one place. The label can display the amount, and the filter can compare the known amount with zero. Both still need tests. A mistake in the shared calculation could affect both at once.

A shared rule has a benefit you can name. A general payment platform for a read-only listing has no such requirement here.

</details>

## Review the claim, then the change

Ask the agent to show the change summary before you read code. Suppose it reports these edits.

| File | Change |
| --- | --- |
| Event data | Set every unknown fee to zero |
| Board logic | Calculate the total once |
| Result check | Expect two events under Free |

**Would you accept this change if all tests pass?**

<details>
<summary>Find the broken promise</summary>

The agent changed the data and the expected result to fit the implementation. The organizer never confirmed the workshop fee. Restore the sample records, preserve the known expectation of one free event, and test a new fee in a separate copy.

</details>

## Optional review of your own change

Look at your own diff. Find where the agent decides an event is free. Ask what happens if a fee is missing. Then ask which dependency it added and what you would lose by removing it. For the supplied project the browser can do this work on its own.

Now compare the version with the original board. Look for unrelated changes in permissions, network requests, or files. If a change touches payments or personal information beyond your expertise, get qualified review before release.

## What will the next agent copy?

In [Lauren Tan’s AI Engineer talk at 4:19](https://www.youtube.com/watch?v=O_zcc6Xl12g&t=259s), she explains why workarounds spread when an agent learns local conventions from existing code. At [7:27](https://www.youtube.com/watch?v=O_zcc6Xl12g&t=447s) she describes repeated timer fixes in a UI.

Try her observation on this project. Suppose the first filter checks only entry fees. A second agent copies that condition into a “Free tonight” email. Where would you correct the shared assumption? Give the next agent a trusted example and a test for the materials fee.

[Read the timestamped transcript](https://ai.engineer/talks/O_zcc6Xl12g-all-code-is-slop-except-mine.md).

A review comment can be short. “If materials are unknown, will the email advertise the workshop as free? Show me that case.”

[Related design principles](../references/README.md) · [Change review sheet](../toolkit/change.md) · [GitHub’s review workflow](https://docs.github.com/en/get-started/using-github/github-flow)

[Next lesson · All 42 tests passed. Which risk is left?](verification.md)
