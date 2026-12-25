# Writing a lesson

A learner should leave each lesson with a decision or a change they can defend. Start by choosing the piece of evidence they will keep.

## Set the balance

Aim for about four parts practice to one part explanation in learner time. A prediction, a directed change, a check, and a new case all count as practice. Watching a talk or reading an answer counts as explanation. This is an editorial target. Check it by observing a first-time learner, including time spent stuck on setup. Do not add deadlines to lessons.

Use books as supporting material for roughly 10 to 15 percent of the course. This is a separate question from time spent practicing. A hands-on exercise can draw on a book. A long paragraph about current tools can still be too much theory.

## Build the exercise

1. Start with a problem a beginner can recognize. Give them enough evidence to make a first prediction.
2. Reproduce the behavior in a small project when possible. Keep a record of the input, action, expected result, actual result, and environment. Identify fictional examples.
3. Introduce a technical term where it helps the learner choose the next action. Move the rest into optional reading.
4. Ask the learner to direct the agent or review a proposal. Supply a worked case for someone without a paid tool.
5. Change one condition. A learner who memorized the first answer should have to think again.
6. Tell them what to save. Try the lesson with a beginner and revise the first step where they need coaching.

## Check a source

Use official documentation for tool behavior and original incident reports for failures. Read the relevant part of a talk’s transcript. Link the speaker, timestamp, and source. Present the speaker’s experience as one case. Create a new exercise using the course project. Link other courses where a reader can dig deeper.

For book references, name the edition and chapter you used. Identify excerpts and secondary summaries accurately. Keep source PDFs, transcripts, private notes, and sample credentials out of commits.

Put model news in a dated note. Distinguish release facts, provider claims, and reproduced results. Record a comparison method even when you lack access to the models. Keep changing rankings and prices out of the core route.

## Check the course

Each lesson has a stable ID matching its filename. Add its route and evidence to the [map](CURRICULUM.md) and [notebook](PROGRESS.md). Check both neighbors. Run the following from the repository root with Python 3 and Node.js 22 or newer.

```sh
python3 tools/check-course.py
node --test labs/calendar/export.test.mjs
node labs/calendar/preview.mjs
```

The starter’s January test should pass while the July preview displays 19:00. That discrepancy is the exercise. Try the [board checks](labs/board/README.md) in a disposable copy. The starter only filters by area. Keep learner solutions outside the supplied starter files.
