---
id: delegate
---

# One agent or three?

[Course map](../CURRICULUM.md) · [Previous lesson](review.md)

You have a working filter. An agent proposes three workers. One will add a checkbox, another will change the price calculation, and a third will rewrite the board while the first two work.

**Which tasks could finish without knowing what the others decided?** Mark each file you expect more than one worker to edit.

## Separate work that can stand alone

On a three-file project, use one editor. The filter and the displayed price need the same definition of free. Another agent changing the same logic can undo a correct decision.

An independent check can still help. Give a reviewer the original visitor request and event records. Ask it to predict the results for each area without seeing the implementation. While it does that, try the keyboard path yourself. Compare both sets of findings with the running board.

This is a way to use parallel work even if you only have one agent. If you run a second agent, limit its access to what the check needs. When independent edits really do need separate folders, Git worktrees let you check out different branches side by side. You still have to reconcile conflicting decisions.

## Try a disagreement

The reviewer says “Show Print workshop. I saw a zero.” The editor says “Hide it. Materials are unknown.” A third agent votes to show it.

<details>
<summary>Resolve the disagreement</summary>

Go back to the visitor’s requirement. They cannot pay a required fee. A vote cannot tell you what the organizer will charge. Keep the workshop out of confirmed free results until the missing fact changes. Add this case to your reusable checks.

</details>

## Decide what the next agent should inherit

In [Lydia Hallie’s talk at 3:14](https://www.youtube.com/watch?v=vlfCjWuv4es&t=194s), she describes recording project knowledge that an agent would struggle to discover on its own. Try this with your board.

Which fact would you put in a shared instruction file such as `AGENTS.md`?

- The selector currently lives in a file called `index.html`.
- An unpublished organizer agreement requires confirmation of all mandatory fees before an event can be called free.
- Your last debugging session took twenty minutes.

Keep the organizer rule if it is real, stable, and suitable to share. The file location is discoverable. The elapsed time is personal history. Keep secrets out of shared instructions. A written request to avoid publishing is also weaker than withholding permission to publish.

**Keep a delegation decision.** Name one task you would run independently, what evidence it should return, and the point where another worker would cost more than it helps.

[Anthropic’s engineering report on parallel research, including its costs and limits](https://www.anthropic.com/engineering/multi-agent-research-system) · [Talk transcript](https://ai.engineer/talks/vlfCjWuv4es-rethinking-claude-code-best-practices.md)

[Next lesson · Eight seconds for three answers](waiting.md)
