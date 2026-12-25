# Is this preview safe to try?

[Course map](../CURRICULUM.md) · [Previous lesson](release.md)

A volunteer sends you a link to a proposed equipment desk update. “It's only a preview. Try placing a hold.” The page has a test banner. The database is called `loans-live`.

Before taking the last camera from a real borrower, trace two paths. Which code reached this address? Where will the button send its request?

## Read the pull request as a reviewer

On GitHub, a pull request proposes bringing changes from one branch into another. Read the description for the intended outcome, then inspect **Files changed**. Suppose you find three edits.

| File | What changed |
| --- | --- |
| Hours | The deadline moved from 5 pm to 4 pm. |
| Test | The assertion now checks for the words “Pick up” without checking the time. |
| Preview configuration | A missing test service address now falls back to the live service. |

A green check would be plausible. The weaker test accepts either hour. A preview can work perfectly while writing to the wrong place.

A useful review comment asks for a specific protection. “Keep an exact check for the approved deadline. When test configuration is missing, disable holds with a clear message. Demonstrate that case with a fictional service and no live credentials.”

## What ran on GitHub?

*Continuous integration* (CI) runs configured checks as changes come together. In GitHub Actions a workflow describes when to run, which machine to use and which steps to execute. Open [this course's workflow](../.github/workflows/course.yml). Find the triggers and follow the command for [example checks](../tools/check-examples.py).

Here a successful check actually requires the studio candidate to fail four particular tests. Someone who fixed the practice starter in place would break the course. The name of the check tells you much less than its expectations.

Look at [the runs](https://github.com/preferedev/agent-native/actions/workflows/course.yml). Open one and compare its revision with the one you intend to review. Check whether any job was skipped. This workflow checks the course. It has no step that publishes a learner's app.

## A build has an environment

An environment combines a version of the program with configuration, resources and permissions. **Development** is where you work. A **preview** gives people a version to inspect. **Production** serves the intended audience. A team may keep a longer-lived rehearsal environment called **staging**.

A host such as [Vercel](https://vercel.com/docs/deployments/environments) can give branches their own preview addresses and configuration. A different address does not create a different database. If an app uses [Supabase](https://supabase.com/docs/guides/database/overview), find which Postgres project actually holds the records. Include any email and payment destinations in the same review.

An environment variable is a named value available to a program. Build tools can copy some values into the browser files. For instance, [Vite exposes variables with its public prefix](https://vite.dev/guide/env-and-mode). Keep secret credentials out of those values. Verify the actual output and the destination without printing secrets in the review.

## Would you approve the preview?

<details>
<summary>Make a limited decision</summary>

Review the diff now. Hold the live action. Ask for a separate test destination, a known fictional kit and confirmation that the preview cannot send real notifications. A fully local simulation may be adequate for checking the button text. It leaves the shared booking rule untested.

After the change, compare the tested revision with the merge and deployment records. If production rebuilds the files with different configuration, repeat a safe read against that release. The [stale build](packages.md) shows why a familiar page alone is weak evidence.

</details>

[Review a pull request](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/reviewing-proposed-changes-in-a-pull-request) · [GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions) · [Workflow artifacts](https://docs.github.com/en/actions/concepts/workflows-and-actions/workflow-artifacts)

[Next lesson · The new cover is live. Why do I still see the old one?](stale-release.md)
