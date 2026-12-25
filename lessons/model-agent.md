---
id: model-agent
---

# Did it open the file?

[Course map](../CURRICULUM.md) · [Previous lesson](problem.md)

You ask two assistants whether Sketch night is free. Both say “No, it costs $30.” One guessed. The other checked. How could you tell?

## Where the answer comes from

In machine learning, training adjusts a model using examples. A language model learns patterns that help it predict pieces of text called tokens. When you ask a question, the model uses what it learned and the information available in that request to generate a response. Running a trained model is called inference.

Your private copy of the events board could have changed ten seconds ago. The model needs a way to see that change.

A coding agent can ask a tool to read the file, use the result to choose a next step, and check its work. That cycle can repeat until the task ends or it hits a limit. What the agent can do depends on the tools and permissions it has.

## Read the activity, then make a call

These are fictional activity records.

| Run | Activity | Answer |
| --- | --- | --- |
| A | Read your question | $30 |
| B | Read the course’s original events file, found materials of 30 | $30 |
| C | Read the copy in your working folder, found entry of 0 and materials of 15 | $15 |

You changed the fee in your own copy this morning. **Which response can you use? What would you ask to see?**

<details>
<summary>Inspect the source of the answer</summary>

C has the strongest evidence. Check the file path and the actual row. A correct tool call in the wrong folder explains why B sounds so convincing. If you meant the published site, even C leaves a gap. Check which version is live.

</details>

## Find those parts in your own setup

You may see several names on one screen. A workspace such as [T3 Code](https://github.com/pingdotgg/t3code) manages sessions. A coding agent such as Codex runs tools. The underlying model proposes actions and produces text. Some products package these pieces together.

The software around the model that runs the loop, handles tools, and applies permissions is often called a *harness*. A tool can be a local file reader. An agent can also connect to external tools through a shared protocol such as [MCP](https://modelcontextprotocol.io/docs/learn/architecture). A connection to a calendar can enable real changes to someone’s schedule. Decide which actions to allow.

## Set up a first session

If you already have a coding agent, keep it. Otherwise, look for a tool that can open a local folder, show file reads and changes, and ask before taking actions. Check the account requirements and price before signing in. You can also practice with the activity records above.

Open just the [practice copy](../labs/board/README.md) as the project. Start a fresh conversation. Choose read-only permissions if the tool offers them. If it asks to publish, install a package, or read another project, decline. This first check needs only the sample files.

> Which file supplies the price for Sketch night? Show the record and explain the total. Do not edit, install, or publish anything.

If the agent cannot read the file, try giving it just the public sample row. Notice how the evidence changes.

**Check yourself.** The agent says it verified the published board. Its activity shows only local file reads. What claim can you safely make? Keep the answer with the file path you checked.

[Google’s language model introduction](https://developers.google.com/machine-learning/crash-course/llm) · [How agents use tools](https://www.anthropic.com/engineering/building-effective-agents)

[Next lesson · Who actually gets the recording?](decode-a-launch.md)
