![](../assets/lessons/verification.png)

# All 42 tests passed. Which risk is left?

[Course map](../CURRICULUM.md) · [Previous lesson](review.md)

Your agent delivers a fix for a booking fee that disappeared from the free filter. The report shows 42 passing tests. Forty cover existing behavior. One checks the new total. The last checks that the page displays the string “Free.”

The price on the listing looks right. A visitor turns on the free filter, and the paid event stays on screen.

The failure sits between the functions the agent tested. To review the claim, you need to know what each check can see.

## Read the test at the level of the promise

| Kind of check | A question it can answer | What remains open |
| --- | --- | --- |
| Unit | Given free entry and $30 in materials, does the cost function return 30? | Does the filter use that function? |
| Integration | When the real event records reach the filter, does it exclude paid materials? | Does the checkbox trigger the correct filter? |
| End to end | In a browser, does selecting Free remove Sketch night and leave Poetry circle? | Can a visitor understand which costs qualify? |
| Usability observation | Can a person complete the task without coaching? | Do other users and devices behave the same way? |

The boundaries vary across teams. The useful part of the classification is the question each check leaves unanswered.

A full browser test can be slower and harder to diagnose than a small check. Cover many combinations of fees with focused tests. Protect the important connection between the checkbox and the result with one browser journey. Use a real person to check meaning.

## Ask where the expected answer came from

A tempting test calls the app’s price function, saves the result, and checks that the screen displays it. That catches a display mismatch. It cannot catch a mistake shared by the price function and the screen.

An independent expectation comes from the product rule. “Poetry circle is visible. Sketch night, Street theater, and Print workshop are absent.” Write down why each one belongs on that side. If a future organizer adds a new category, a reviewer can decide which assumption changed.

A common failure is checking only the happy path. In our [browser experiment](../labs/board/findings.md), the broken filter and the corrected filter both showed Poetry circle. A test that checked only for that event would have accepted both implementations.

## Make the test earn your trust

Imagine the agent brings back this report.

> I added a regression test and all checks pass on my branch.

A strong follow-up is “Show the new check on the old version, then on the proposed version. Keep the input and the expectation fixed.”

On the old version you want the relevant failure. An error about a missing browser proves nothing about prices. On the new version you want to see the same setup reach the correct result. The [calendar lab](../labs/calendar/README.md) gives you a small example of that sequence.

When the old version is unavailable, use a disposable copy. Deliberately substitute the known-bad rule and see whether the check notices. A test that stays green tells you where to investigate. Keep deliberate faults out of the release branch.

## What the green check beside a pull request means

Many projects use *continuous integration*, or CI, to run a defined set of checks automatically on a clean machine. That machine starts from a particular commit, installs the project’s dependencies, and runs the configured commands.

A local pass and a CI failure can both be accurate. Your computer might contain a file nobody committed. The runner may use a different runtime version or a case-sensitive filesystem. A test might depend on today’s date or on an external service.

Before asking an agent to fix a red check, read the earliest meaningful failure. A failed install can cause five later steps to fail. If a green check covered only formatting, the product behavior remains untested. Match the check name, command, version, and result to the claim you intend to make.

## When to stop

A visitor needs the price rule to hold, the controls to work together, and the failure state to be honest. Once those risks are covered, a fiftieth near-identical example may add little. A single test involving an organizer who changes the price after publication could reveal an entirely new problem.

[Playwright on user-visible behavior](https://playwright.dev/docs/best-practices) · [GitHub on continuous integration](https://docs.github.com/en/actions/get-started/continuous-integration)

[Next lesson · Eight seconds for three answers](waiting.md)
