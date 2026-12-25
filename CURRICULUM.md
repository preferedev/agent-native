# Course map

[Course home](README.md) · [Start learning](lessons/hour-late.md)

An **agentic builder** can decide what’s worth building, direct an agent efficiently, understand the system it creates, and judge whether real people can use it safely. The agent can write the code. The builder owns the decisions and the outcome.

No programming experience required. Learn technical concepts through the choices they help you make. You’ll read small changes, diagrams, logs and test results without memorizing commands or reviewing thousands of lines by hand.

## Ready to try

1. [The tests passed. You missed the show.](lessons/hour-late.md) with an [optional calendar lab](labs/calendar/README.md)
2. [Who actually gets the recording?](lessons/decode-a-launch.md)
3. [Who gets the last seat?](lessons/last-seat.md)

## Planned V1 coverage

These are learning goals for the full course. The opening lessons introduce several of them. Each topic will be taught through a decision or working change. The events board is a running example you can replace with a project of your own.

### Decide what to build

- **Who needs this?** Watch someone find an event on their phone. Identify one real frustration, define what success looks like and reject an unnecessary feature.
- **What makes a design feel good?** Compare two versions of the same screen. Use hierarchy, spacing, typography, contrast and plain language to make the next action obvious. Try the result on a narrow screen and with a keyboard.

### Understand your tools

- **What’s doing the work?** Learn how models learn patterns from examples, how they generate responses and why a confident answer can be wrong. Trace one request from an agent workspace such as T3 Code through a coding agent to a model and back to a file change.
- **How do builders find their way around?** Build on [the launch post exercise](lessons/decode-a-launch.md). Find the project on GitHub (GH), inspect the model card on Hugging Face (HF) and look up the company in Y Combinator’s (YC) directory. Explain what each source tells you. Check whether the code and the model weights have different licenses.
- **Can you undo a bad change?** Learn how Git records project history and GitHub hosts collaboration. Ask the agent to make a checkpoint, work on a branch, show the changes in a pull request and restore the working version.

### Direct agents efficiently

- **What does the agent need?** Give it a goal, a failing example, relevant files and a way to check success. Decide what it may change and which actions need approval.
- **When is another prompt a waste?** Compare two attempts at the calendar bug. Look at tokens, cost, time, unrelated edits and whether the fix holds up. Practice narrowing a request, supplying missing evidence and stopping an unproductive loop.
- **When do more agents help?** Try an independent review while another agent checks the interface. Decide which tasks can run in parallel, where changes could conflict and when one agent is enough.

### Understand the software you ship

- **Where does the event time come from?** Follow a record from a database through a backend API to the screen. Learn lists, dictionaries, types, functions and state by tracing what changes at each step.
- **Why does the page feel slow?** Visualize asynchronous requests. Identify which requests can overlap, what must wait and what the user sees when a request fails.
- **How much system design do you need?** Sketch the simplest architecture that serves your users. In a practice booking app, have two people try to claim the last seat. Explore how the database can enforce the rule even when both requests arrive together.
- **Can someone see another person’s data?** Use two fake accounts in a practice app. Check whether the server protects a private draft even when the interface hides it. Learn the difference between signing in and having permission.

### Verify, ship and maintain

- **Do the tests prove the fix?** Reproduce the bug, check that a test catches it before the change and watch it pass afterward. Review the relevant change and question unnecessary dependencies or large rewrites.
- **Is it ready for users?** Deploy a small product, check secrets and operating costs, and watch someone use it without coaching. Decide what needs fixing before wider release.
- **What happens after launch?** Use logs and feedback to diagnose a failure, rehearse a rollback on a preview and verify that the previous version works.

## What counts as finishing?

Ship a small working product that someone else can use. Choose your own idea or use the events board. Show which feature you cut, explain how data moves through the system, and demonstrate how you verified the main user flow. Then respond to a new bug or user request without losing what already works.

A beginner should also be able to read an unfamiliar launch post, explain what the tools do and find evidence for a claim they’re unsure about.
