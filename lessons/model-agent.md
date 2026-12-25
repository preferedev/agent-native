![](../assets/lessons/model-agent.png)

# Did it open the file?

[Course map](../CURRICULUM.md) · [Previous lesson](spec.md)

You ask two assistants whether Sketch night is free. Both say “No, it costs $30.” The words alone give you no way to tell which assistant actually checked.

## Where the answer comes from

In machine learning, training adjusts a model using examples. A language model learns patterns that help it predict pieces of text called tokens. When you ask a question, the model uses what it learned and the information available in that request to generate a response. Running a trained model is called inference.

Your private copy of the events board could have changed ten seconds ago. The model needs a way to see that change.

A coding agent can ask a tool to read the file, use the result to choose a next step, and check its work. That cycle can repeat until the task ends or it hits a limit. What the agent can do depends on the tools and permissions it has.

## What happens during one turn

Suppose the agent has permission to inspect the project. A single message from you can lead to several model calls. Here is a simplified example of the activity a tool log could show.

| Step | Observable activity | What becomes possible |
| --- | --- | --- |
| 1 | Search the project for “Sketch night.” | Locate the event record. |
| 2 | Read the record. Entry is zero. Materials cost $30. | Distinguish the two charges. |
| 3 | Find the function that produces the price label. | Establish whether the app counts both fees. |
| 4 | Open the page and read the row. | Compare what a visitor sees with the stored facts. |

Between steps, the tool returns information to the agent. The model can choose a different action in response. If the first search finds two files, the next step might be to inspect which one the page loads. If the tool reports access denied, repeating the same search cannot establish the price.

A fixed workflow can run all four checks in the same order every time. An agent earns its extra cost when it has to choose the next step based on what it finds. Once you know exactly which check catches the bug, keeping that check as an ordinary automated test makes future runs cheaper and more predictable.

## A good answer from the wrong file

Imagine you edit the materials fee in your own copy of the board. The course starter still says $30. Your version now says $15.

An agent opens the starter, finds the right event, adds the costs correctly, and tells you $30. Every calculation was right. The agent was looking at a different version.

This matters when you choose how to respond. A more capable model reading the same stale record could give you the same answer. Pointing the agent at your working folder changes the evidence it has. If a visitor reports a price on the published site, the relevant evidence is the deployed version.

## What the names in your workspace mean

You may see several names on one screen. A workspace such as [T3 Code](https://github.com/pingdotgg/t3code) manages sessions. A coding agent such as Codex runs tools. The underlying model proposes actions and produces text. Some products package these pieces together.

The software around the model that runs the loop, handles tools, and applies permissions is often called a *harness*. A tool can be a local file reader. An agent can also connect to external tools through a shared protocol such as [MCP](https://modelcontextprotocol.io/docs/learn/architecture). A connection to a calendar can enable real changes to someone’s schedule. Decide which actions to allow.

## What a tool call proves

“I checked the price” is a claim. An activity record showing a read of the right file lets you see where the answer came from. Even that record only establishes what was in that copy at that moment. To check what a customer actually saw, the agent needs access to the same version the customer used.

[Google’s language model introduction](https://developers.google.com/machine-learning/crash-course/llm) · [How agents use tools](https://www.anthropic.com/engineering/building-effective-agents)

[Next lesson · What a model learns from examples](learning.md)
