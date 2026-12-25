# Give someone the controls

[Course map](../CURRICULUM.md) · [Previous lesson](own-brief.md)

Open the [brief for your own product](own-brief.md). The first thing you need is a complete path through the product that one person can try. A folder with twelve screens and no working result makes that first conversation hard.

## Start with one result

Create a clean workspace. Keep raw interviews, credentials and your saved test example elsewhere. Use a fictional input. Ask an agent to explain the smallest implementation that could take that input all the way to a useful result.

Before authorizing edits, settle which files the agent may change and which decisions it must bring back to you. Set a stopping point you can observe. “Stop when I can complete this one task locally” is more useful than “Spend a while polishing it.”

When the agent returns, open the result yourself. Trace one value through the implementation. Ask for the few lines that read the input, the rule that changes it and the part that displays it. Compare the behavior with your prediction.

A dependency deserves the same review as a new feature. Ask what it does, what it can access, and what the product would lose without it. If the project needs none, explain how the built-in tools cover the job.

## Make a deliberate design choice

Before showing the product to someone, ask what they need to notice first. In the tile example the learner might want a large photograph. A person standing in front of a shelf might need the drawer code large enough to read from an arm’s length away.

Use an [interface review](../toolkit/interface.md) to record the comparison. Try two variations that give different answers to that question. Compare them with a long value and a missing one. Choose a version and explain the consequence for the next action. Check the layout at the width the person will actually use. Try the task with only a keyboard.

## Watch without coaching

Use fictional data and ask permission to observe. Give the person a goal in their own terms. Let them choose the controls.

| Instruction | What you can learn |
| --- | --- |
| “Click Clay and select Stoneware.” | Whether the person can follow steps you supplied |
| “You need the blue sample made with stoneware. Where would you look?” | Whether the person can discover how to narrow the results and interpret a drawer code |

If the person hesitates, wait. Ask what they expected. Note the action, what the product showed and what happened next. Mark any help you gave. A successful attempt after a hint tells you something different from an independent one.

Choose one change justified by that observation. If the product worked well, explain the design decision you would keep and try a harder case. Avoid inventing a defect to complete the exercise.

## Review the change before releasing it

Use the [change review](../toolkit/change.md) to track your evidence. Ask for the changed files and a summary of behavior. Check a relevant part of the diff against the brief. Look especially for a new permission, a weakened check or a change to the sample data. Record one decision you made about the agent’s work and the evidence behind it.

Use the example you held back. Compare its expected result with the actual result. Include a negative case where the product should refuse, ask for clarification or show no match. Save the smallest example of a failure you encountered. Demonstrate the fix and repeat the original successful path.

If you encountered no defect, use a throwaway copy to remove a required file or alter a known input. Show that one of your checks catches the change. Label this as an injected failure.

## Deliver a known version

Give the release a version you can find again. Save a copy of the reviewed files. Decide which outcome would make you withdraw this version and how you will notice it. For a small pilot, watching the recipient repeat the task can supply the first observation.

For a static public demo, use the [release lesson](release.md) with your own file list. Confirm that the published files and their history contain only material you can share. GitHub Pages delivers static files. A server application needs its own deployment process. Keep it private until you understand its access and operating costs.

If the right audience is a single person, deliver a reviewed private copy with instructions. Record the scope honestly. A private handoff demonstrates delivery. Public deployment remains untested.

Ask the recipient to open the delivered version outside your workspace. Record the version, the task and what happened. If you can’t verify delivery, pause the review at this point. Keep a release that exposes private information or gives a dangerous answer offline.

[How to design an observation task](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing) · [W3C on keyboard access](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html) · [GitHub Pages visibility](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

[Next lesson · Take the next request without starting over](next-release.md)
