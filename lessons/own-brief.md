# What will you build without a starter?

[Course map](../CURRICULUM.md) · [Previous lesson](studio.md)

For your final project, find one person who has a recurring task and build something they can use. Start with an empty folder. Choose a problem outside the events board, print shop, equipment desk, calendar and billing examples. You can use a coding agent throughout.

Keep the first version small enough to hand to someone else. You’ll need it again for a change you haven’t seen yet.

## Find the last time something went wrong

Use the [observation sheet](../toolkit/discovery.md) if useful. Ask someone to walk you through a recent task. If they normally use confidential material, ask them to invent a harmless example. Take notes with permission. Keep them outside your project folder.

Try “What did you have to check twice?” Then watch the next action. Did they consult a second document, call someone, or redo work? What made the consequences matter? Ask them to show you an ordinary case that goes smoothly, too. That gives you a useful comparison.

If nobody is available, begin with a task you do yourself. Mark outside observation as pending. An agent can help rehearse interview questions. It cannot supply the experience of the person you hope to help.

## A worked example of cutting scope

A fictional ceramics instructor asks for a searchable photo catalog of sample tiles. She shows you the paper chart she used yesterday. Two glazes share the same name. One sample came out blue and the other brown. The difference was the clay underneath. Each drawer already has a code.

Which fact should drive the first release?

<details>
<summary>Compare two briefs</summary>

**First attempt.** Photograph all the tiles, add image search, and rank results by similarity.

**Revised brief.** Given a glaze name and clay type, help the instructor find every matching drawer code. If the clay is unknown, show the alternatives with their clay types. Never suggest that the first result is the only match.

The revised brief fits the observed search. Before implementing it, ask the instructor to try a revised paper chart with a clay column. If that resolves the problem at the shelf, a catalog may add work. If the instructor needs to look up the same information in a different room, a small digital directory has a reason to exist.

This is an example of how a requirement changes. Choose your own problem for the assessment.

</details>

## Make a promise another person can check

Write your answer to these questions before asking the agent to propose features.

- Who will use the result, in what situation, and what will they do next?
- What happens today? Which observation justifies changing it?
- What can you leave out? What would make you reconsider?
- What should happen on an ordinary input, an ambiguous input, and an input the tool cannot handle?
- What information must stay off the published page and out of the agent’s workspace?

Try to give two people the examples without your answers. If they disagree about the intended result, resolve the rule before writing code. A disagreement can also mean that the product should display uncertainty.

Use the [working brief](../toolkit/brief.md) and [architecture decision](../toolkit/architecture.md) if they help. Record what you know separately from what you inferred.

## Choose who does the work

An agent can help build a tool that needs no model when people use it. For the tile directory, comparing two known fields is enough. A model that guesses a clay type from a description introduces a new question. How will you detect a confident wrong guess before someone uses the result?

Draw the journey of one piece of information in words. Where does it originate? What changes it? Where does it persist after you close the page? Who can read it? Name one simpler design you considered, and the first requirement that would break your choice.

For the first release, prefer fictional records and reversible actions. If the useful version would handle private information, payments or messages to real people, demonstrate that boundary with a simulation. Document what it leaves untested.

## Agree on the trial

Ask the person to describe a task they could try with the first version. Save one example for later. Arrange for someone to bring you a new request after they use it. They can be the same person. Keep that request out of your first brief.

You’re ready to start when someone else could tell whether the product helped without asking the agent that built it.

[YC on talking to users](https://www.ycombinator.com/library/Iq-how-to-talk-to-users) · [Choosing storage](architecture.md) · [Checking where data goes](decode-a-launch.md)

[Next lesson · Give someone the controls](first-release.md)
