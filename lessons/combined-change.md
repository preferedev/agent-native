# Both branches passed. What did the merge break?

[Course map](../CURRICULUM.md) · [Previous lesson](delegate.md)

Two people are updating the camera desk’s website. One agent changes how the catalog describes a kit. A second agent changes which button the visitor sees. They edit different files. Both finish their tests. Git combines their work without reporting a conflict.

A visitor can now reserve a camera that is away for repairs.

## What each agent saw

A *branch* gives a line of work a name. Both branches began with the same saved version. At that point, the catalog could report two states, `available` and `out`. The page always said “Ask the desk.”

The first agent changes the catalog. It adds a state called `repair`. A kit can be physically present but unavailable for a loan. The new check asks whether a kit marked for repair has the status `repair`. It does.

The second agent changes the page. It writes a rule for the two states that existed when it started.

> If the kit is out, show “Join waitlist.” Otherwise, show “Reserve.”

The agent checks an available kit and a kit on loan. Both show the correct action.

**Before looking at the combined result, list every state that can now reach “otherwise.”**

<details>
<summary>Trace one kit across both changes</summary>

| State after the merge | Action on the combined page | Agreed action |
| --- | --- | --- |
| available | Reserve | Reserve |
| out | Join waitlist | Join waitlist |
| repair | Reserve | Ask the desk |

The catalog tells the truth about the repair. The page interprets every state except `out` as permission to reserve. “Otherwise” grew from one possible value to two without anyone editing that line again.

</details>

## What Git checked

A *merge* brings changes from different histories together. Git can often combine edits mechanically when they affect different parts of the project. A merge conflict means Git needs help deciding which content to keep. A clean merge says nothing about whether the choices in different files still agree.

The two agents shared an assumption about the set of states. We could have found the dependency before either agent changed a file by asking one question.

> What values can your change produce that another part of the product must interpret?

The person responsible for the product can settle the missing decision. A kit under repair has no reliable return date, so it should offer neither a reservation nor a place on the waiting list.

## Reproduce the failure

The [local replay](../cases/merge.py) uses two authored edits and a real Git merge. It runs Python functions at each stage. We measured the following behavior with Git 2.56 and Python 3.12. The experiment involves no live inventory or model calls.

| Stage | Result |
| --- | --- |
| Separate work | The repair status check passes. Both action checks pass. |
| Combined version | All three checks still pass. A fourth check for the action on a kit under repair fails. |
| Revised action rule | All earlier checks pass. A new, unfamiliar state also produces “Ask the desk.” |

To run it, use Python 3.10 or newer and Git 2.28 or newer. From a downloaded copy of the course, run `python3 cases/merge.py`. The script creates and removes a temporary repository. You should see one intentional failure followed by the corrected cases. Run it again for a clean start.

The fix allows “Reserve” only for an available kit and “Join waitlist” only for a loaned kit. Every other state directs the visitor to staff. That fallback fits this desk. A different product might need to block the action and alert an operator.

The replay checks the text offered to a visitor. A real reservation service must also check current availability when a request arrives. The state can change after the page loads.

## Divide the next job differently

Before parallel work, agree on the states and actions. Give one person ownership of the shared rule. A second person can write independent examples while the first implements it. A third can review how the fallback looks on a phone. Identify who will run the checks on the combined version.

A *worktree* gives each branch its own working directory. That keeps one editor from overwriting another editor’s local files. It cannot reconcile different meanings of “available.” A merge queue can rerun checks on the combined version. It can catch only what those checks observe.

For a tiny change, one editor and an independent check are often enough. Use the [parallel work review](../toolkit/parallel.md) when you need to split a larger change.

[Git on merging](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging) · [Git worktrees](https://git-scm.com/docs/git-worktree) · [GitHub merge queues](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue)

[Next lesson · Is an unknown price free?](follow-data.md)
