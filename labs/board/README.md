# Your first release

Build a filter for a small events board. The people and listings in this exercise are fictional. The browser runs the entire app on your device. It needs no account, database, build step, or API key.

## Get a working copy

1. On GitHub, use **Code** and **Download ZIP**, then extract the archive. Skip this step if you already have the repository on your computer.
2. Make a copy of the [site folder](site/) outside the course repository and name the copy `my-board`. Keep the three files together. Open that copy in your coding agent. Keep it separate from your other projects.
3. Open the copy of `index.html` in a browser. Expect four events. Choose Park Slope and expect two. Clear the filter and expect four again.

If the page has no listings, check that you extracted the archive and kept both JavaScript files beside the HTML file. The GitHub file viewer shows the source. Run the downloaded copy to use the controls.

## Build something small enough to finish

A visitor has no money to spend on admission or materials. Help them find an event they can attend. The [visitor’s story](../../lessons/problem.md) explains the problem. Use the [example brief](../../lessons/brief.md) or give the agent your own version.

Let the agent inspect the three files. Ask it to tell you where the controls, event records, and price calculation live. Check its answer in [index.html](site/index.html), [events.js](site/events.js), and [board.js](site/board.js).

Work on a [checkpointed copy](../../lessons/checkpoint.md). Decide which change to permit. Keep the sample data intact. A real visitor should be able to use both filters together.

## Before sharing

Try these checks on your changed copy. Record the actual results in your own notebook.

| Action | Expected result |
| --- | --- |
| Open the page | Four events. The workshop has an unconfirmed price. |
| Show only free events | Poetry circle is the only result. |
| Keep that choice and select Park Slope | No matches. The page explains how to recover. |
| Turn off the free filter | Both Park Slope events return. |
| Enable it again, then clear all filters | Four events. Both controls return to their initial values. |
| Repeat using only the keyboard | You can reach, change, and reset both controls. |

Now change just the workshop materials fee in a disposable copy. Replace the unknown value with zero and reload. Predict the result before checking. Restore the original record. This catches implementations that hard-code the answer.

[Compare your results with the browser experiment](findings.md) after you try the checks.

## Finish

[Review and ship the board](../../lessons/release.md). Then [handle a change request](../../lessons/ownership.md). Keep the original files so you can repeat the exercise. If you cannot use an agent yet, write the brief and evaluate the sample proposals in the lessons. Come back for the working release when you have access.
