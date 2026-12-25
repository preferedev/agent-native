# What happened when we tried the filter

[Try the exercise first](README.md) · [Review the price rule](../../lessons/follow-data.md)

We tried two filter rules on the four fictional records in the starter. Each run used the same data and a disposable copy of the page. Chromium 155 ran locally on Linux at a width of 320 CSS pixels. We used Playwright to check the page’s text and controls. No model scored the result.

## Predict which check can catch the shortcut

The first version accepted any event with zero admission. The second required both entry and materials to be confirmed zero. A test that asks only “Can I find Poetry circle?” passes on both versions.

| Input | Observed matches |
| --- | --- |
| Free admission rule, all areas | Sketch night, Poetry circle, Print workshop |
| Both costs confirmed zero, all areas | Poetry circle |
| Both costs confirmed zero, Park Slope | No matches |
| Both costs confirmed zero, all areas, workshop materials changed to zero | Poetry circle, Print workshop |

Checking for an incorrect inclusion caught the first bug. Changing the data revealed whether the filter recognized a newly eligible event.

## Repeat it

Ask an agent to introduce the first rule in a practice copy. Read the entire result list and predict which records will disappear with the stricter rule. Apply the second rule and try the same sequence. Restore the original data after the last check.

In the tested copy, the keyboard could select filters and reset them. Clear filters restored all four records. The page fit at the tested width and made no outside network requests. Those checks say nothing about whether a visitor understands the wording. A different implementation needs its own checks.

**Change the experiment.** Let the organizer enter a price as text. Should the app reject a malformed record, normalize it before use, or flag the fee as unknown? Decide which layer owns that rule and demonstrate the outcome.
