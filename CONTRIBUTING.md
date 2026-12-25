# Writing a lesson

Start with what the learner needs to understand or be able to do when directing an agent. Choose the lesson format that fits. There is no target split between reading and practice.

## Choose the right depth

- **Concept.** If the obstacle is an unfamiliar idea, explain how it works and where it matters. A beginner can understand why a model needs a tool to read a local file without installing an agent. Finish when the idea is clear. No quiz, written answer, or lab is required.
- **Decision.** If two choices look reasonable, show the trade-off. Give the learner the facts available to the builder, then explain which fact changes the choice. They can think it through without opening a project.
- **Investigation.** Give the reader a symptom and observations. Ask which check would distinguish two plausible explanations. Separate measured results from fictional reports. Include a way to reproduce the observation and state the limits of the test.
- **Hands-on.** If the learner needs to perform or verify an action, let them do it. A description of a rollback cannot tell them whether they can recover their own working version. Use a safe copy, explain what success looks like, and show how to reset.

A lesson can combine these approaches. The map names the main one. Keep an example in the explanation when it makes an idea click. Add an exercise only when doing it would reveal something the example cannot. Mark extra experiments as optional.

## Write for an international audience

Use US English and express prices in US dollars. Use fictional people and records. Keep personal details out of examples, screenshots, and commit metadata. Mention a location only when it affects the task, such as a neighborhood filter or a time zone calculation.

Keep the same facts across the brief, sample data, worked answers, and tests. If a workshop changes price, check what the browser displays, what the filter includes, and what the lesson asks the reader to verify.

## Review the lesson

Ask what a beginner could still misunderstand. If they think every asynchronous request runs in parallel, explain the dependency that forces one request to wait. If they understand the dependency but cannot tell whether their app is waiting, a timing trace could help. Only ask them to build a service if building it is itself the skill.

When a lesson does require a working change, reproduce the behavior. Give a learner without a paid tool enough information to follow the reasoning. Keep project work in the same copy where possible. Check the hardest step with a beginner before adding more instructions.

## Check a source

Use official documentation for tool behavior and original incident reports for failures. Read the relevant part of a talk’s transcript. Link the speaker, timestamp, and source. Present the speaker’s experience as one case. Connect the claim to a decision a builder faces. Link other courses where a reader can dig deeper.

Use books as supporting material, roughly 10 to 15 percent of the source mix. For book references, name the edition and chapter you used. Identify excerpts and secondary summaries accurately. Keep source PDFs, transcripts, private notes, and sample credentials out of commits.

Put model news in a dated note. Distinguish release facts, provider claims, and reproduced results. Record a comparison method even when you lack access to the models. Keep changing rankings and prices out of the core route.

## Check the course

The filename without its extension is the stable lesson ID. Keep it when editing a title. Add its title and place in the sequence to the [map](CURRICULUM.md) and [notebook](PROGRESS.md). Check both neighbors. Run the following from the repository root with Python 3 and Node.js 22 or newer.

```sh
python3 tools/check-course.py
python3 tools/test-progress.py
node --test labs/calendar/export.test.mjs
node labs/calendar/preview.mjs
```

The starter’s January test should pass while the July preview displays 19:00. That discrepancy is the exercise. Try the [board checks](labs/board/README.md) in a disposable copy. The starter only filters by area. Keep learner solutions outside the supplied starter files.

The [print desk check](labs/print-desk/check.html) needs a learner’s local script. A missing script must never report success. In a disposable copy, compare the two rounding rules and browser sequences in the [handoff investigation](lessons/handoff.md).

The accounts lab intentionally ships a candidate that fails four checks. Run `node --test labs/studio/acceptance.mjs` to inspect them. Keep the original candidate intact.

### Reproduce the automated checks

[Course checks](.github/workflows/course.yml) runs on main and pull requests. Run `python3 tools/check-examples.py` from the root with Python 3.10+, Git 2.28+, Node.js 22+ and npm 10+. It checks the intentional starter failures and runs the offline build in a temporary copy. The merge simulation uses a separate temporary repository.

For the [browser checks](tools/check-browser.cjs), use Chrome or Chromium and Playwright Core 1.66.1. Set `CHROME` to your executable and `NODE_PATH` to the directory containing the installed library, as in the workflow. Run `node tools/check-browser.cjs` and `node cases/cache.cjs`. These checks cover selected interactions, file loading, and caching. Verify changed content and usability separately. The optional [embedding run](cases/search/README.md) and [token counts](cases/context/README.md) require their own setup.

## Illustrations

Start each lesson with its title. Add a figure when it helps a reader follow a process or compare outcomes. Include the same information in the text or image description.

The [README illustrations](assets/readme/art/) are original SVGs. The [renderer](tools/edition.cjs) uses the kit’s fonts and color tokens to create the covers, previews, and teaching figures. The finished PNGs are included. Reading the course and running the labs require no design tools.

To regenerate them, run `node tools/edition.cjs /path/to/kit` with Node.js 22 or newer and `playwright-core` available. The kit directory must contain `fonts/` and `tokens.json`. Set `CHROME` to your Chromium executable if needed.

## Licensing contributions

Only submit material you can license under the [project terms](LICENSE.md). Original educational content uses CC BY 4.0. Code and software examples use MIT. Keep third-party material under its own terms and link to the source.
