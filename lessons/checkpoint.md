![](../assets/lessons/checkpoint.png)

# Can you get back to the working version?

[Course map](../CURRICULUM.md) · [Previous lesson](architecture.md)

Your area selector works. Your next change might break it. Before delegating that change, open the [starter](../labs/board/README.md) and pick Park Slope. Write down the two events you see.

## Keep a known working version

A folder copy is enough for this rehearsal. Keep the starter untouched and make a second copy of your working folder. Open the second copy and confirm the area selector works there too.

For an ongoing project, Git records named points in the history of your files. A *commit* records a version of the files you selected. A *branch* gives you a place to try changes while keeping a name for the original version. Neither action by itself publishes your files to GitHub.

If you want to practice Git, use a standalone copy outside any existing repository. Give your agent this task.

> Check where the project begins and which files Git can see. Stop if this folder belongs to a different project or contains unrelated work. Show me the files you want to include. Wait for my approval before creating a local Git history for the three starter files. Keep it local.

After you approve the files, ask it to record the working version, show the commit ID, and create a branch for the filter. Save the ID. You can now identify the exact version you tested.

## Read the agent’s terminal

The terminal is a text interface to programs on a machine. A command runs in a particular folder with the permissions available there. You can judge a proposed action without memorizing its spelling.

If the agent reports “working tree clean,” Git sees no pending changes under the settings used for that check. It doesn't tell you whether the branch was pushed, the app was deployed, or a database was changed. Ignored files may still be present.

If the agent proposes installing a package, identify the project it will modify. In many JavaScript projects a manifest lists dependencies and a lockfile records the resolved versions. A change to either can affect what other machines install. Some packages run scripts during installation. The three-file board has no installation step. Ask what the added package would provide before allowing it.

## Inspect one small change

Let the agent change the label “Area” to “Neighborhood” in the practice copy. Ask for the *diff*, a comparison with the working version. Imagine the diff shows the label change and a second change deleting the event records. If your actual diff only changes the label, leave the records alone.

**Would you keep either change?**

<details>
<summary>Make the recovery precise</summary>

The label can be a reasonable experiment. The deleted data has no place in it. Ask the agent to explain where the deletion came from. If it belongs to another task, pause and protect that work. In this isolated rehearsal, restore just the accidental deletion and repeat the Park Slope check.

Now undo the label experiment as well. Compare with your saved copy or ask for an empty diff and a list of untracked files. Check the selector once more.

</details>

## Authorize the first real change

Give the agent [your filter brief](brief.md). Ask for one small change and the evidence you requested. Review the changed filenames before reading individual lines. If a new service or package appears, ask which requirement needed it.

On GitHub, a *pull request* lets someone inspect a proposed change before merging it into the main version. A review comment could say “Please show the empty result in Park Slope and how a visitor gets back.” That is a testable request.

## What merging means

Suppose one branch changes the price label and a second branch changes the filter. Git may be able to combine the files automatically because the edits occur on different lines. The resulting product can still call an event free in one place and paid in another. Merging establishes that the edits fit together as text. Repeat the product check on the combined version.

**Keep your recovery instructions.** Identify the saved version, the specific change you allowed, and the behavior you checked after undoing it. A saved copy of code does not restore deleted records in a live database.

[GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow) · [How Git records a reversal](https://git-scm.com/docs/git-revert)

[Next lesson · Which price will they remember?](hierarchy.md)
