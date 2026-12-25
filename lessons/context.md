![](../assets/lessons/context.png)

# The second session forgot why

[Course map](../CURRICULUM.md) · [Previous lesson](brief.md)

On Monday an agent correctly excluded unknown fees. On Friday a new session “simplifies” the code by assigning zero to every missing cost. The tests stay green.

The instruction had been perfectly clear on Monday. Where did the decision live on Friday?

## A session sees a selection of your work

The model gets a finite amount of information for each call. The surrounding agent chooses what goes into that call. It can include your request, project instructions, prior replies, tool descriptions, and excerpts from files. A filename in the sidebar tells you which project is open. It gives no guarantee that the model has read a particular file.

As the session grows, the agent may shorten earlier history into a summary. This is often called *compaction*. A summary might preserve “implemented free filter” and discard the discussion about mandatory materials. The files still exist. The reason for a distinction can disappear if the conversation was its only record.

A large context window gives you more room. It cannot decide which of two contradictory specifications is current. If a draft says to treat unknown fees as zero and a later decision reverses that, including both without dates makes the task harder.

## Put each fact where it will be used

| Information | Useful home | Why |
| --- | --- | --- |
| “Today, only inspect the bug.” | The current request | The restriction applies to this run |
| “The starter is intentionally broken.” | Repository instructions near the lab | Another session could mistake the example for a maintenance task |
| “Unknown mandatory costs exclude an event.” | The product rule, with a regression test | A later change should fail a check if it violates the rule |
| “Park Slope is empty in the preview, but I haven’t checked the published site.” | A handoff note tied to a version | The next person knows exactly what remains open |
| “The bank feed last refreshed at noon.” | A live status lookup | Copying a changing fact into instructions makes it stale |

A regression test is a check you keep because something that worked once can break later. The test preserves an example. The product rule explains why the example matters. Both are valuable when a new organizer starts charging optional fees.

## The handoff that prevents a second investigation

Here are two ways an agent could leave the project.

> I fixed the main bug. There’s still a weird issue with the filter. Look into it.

> In the local copy, the free filter now excludes paid materials and unconfirmed prices. The original data file is unchanged. With Free on and Park Slope selected, the count correctly shows zero. Clear filters restores the area but leaves Free checked. Reproduce that sequence in the browser. I haven't changed the reset handler or published anything.

The second handoff carries a state someone else can reproduce. It identifies what was observed, where to resume, and what is still uncertain. It leaves out the agent’s discarded theories.

For a longer job, add a commit ID and the command or steps that produced the result. The next session should inspect the current state before trusting the note. Someone else may have changed the branch since the handoff was written.

## Continue, redirect, or start again?

**Continue** when the agent has the right files and the next step builds on recent evidence. A new session would have to recover all that context.

**Redirect** when a single assumption is wrong. If the agent says there are no free events anywhere, point out that Park Slope is selected. Ask it to repeat the observation with all areas selected.

**Start again** when the conversation contains several abandoned designs and the agent keeps reviving them. First preserve the working version, the smallest failing case, and the decisions still in force. Starting a fresh chat does not undo file changes or terminate a background process.

A useful check before resetting is to ask what evidence currently rules out the agent’s leading explanation. A precise answer can save a restart. If the agent quotes a stale file, correct the source first.

[Repository instructions](https://agents.md/) · [Anthropic’s experience with work across sessions](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)

[Next lesson · How much access does this task need?](tools.md)
