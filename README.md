<h1 align="center">
  <a href="lessons/hour-late.md">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/readme/terminal-dark.png">
      <img src="assets/readme/terminal-light.png" width="100%" alt="Agent Native · Build software with AI agents">
    </picture>
  </a>
</h1>

<p align="center">
  <a href="lessons/hour-late.md"><strong>Start here</strong></a> &nbsp; · &nbsp;
  <a href="CURRICULUM.md">60 lessons</a> &nbsp; · &nbsp;
  <a href="PROGRESS.md">Notebook</a>
</p>

**Agent Native** is a free, open-source course on directing coding agents. Learn to turn a user’s problem into a clear brief, give an agent the access it needs, and judge the result before you ship.

No programming experience required. Learn at your own pace, right here on GitHub. [Open your first project](START.md).

## Your agent says it’s ready. Would you ship it?

The tests pass, but a visitor adds a 6 pm event to their calendar and arrives an hour late. Your agent offers to replace the calendar library. You have one message before it starts editing.

<details>
<summary><strong>What would you ask it to check first?</strong></summary>

> Trace one July event. Show the time saved by the organizer, the time exported to the calendar, and the time displayed in New York. Compare it with a January event that works. Leave the files unchanged.

In July, 6 pm in New York is 10 pm UTC. The file says 11 pm UTC. The phone is reading the file correctly. Replacing the calendar library could leave the faulty calculation untouched.

[See why the test passed](lessons/hour-late.md) or [try the broken exporter](labs/calendar/README.md).

</details>

<p align="center">
  <a href="lessons/hour-late.md"><img width="32%" alt="An hour late" src="assets/readme/clock.png"></a>
  <a href="lessons/decode-a-launch.md"><img width="32%" alt="Who gets the audio?" src="assets/readme/mic.png"></a>
  <a href="lessons/last-seat.md"><img width="32%" alt="One seat, two tickets" src="assets/readme/chair.png"></a>
</p>

## Course map

Eight parts, 60 lessons, five labs. Finish by building a product for someone else, handling a change request, and proving you can recover a working version.

| Part | What you’ll learn |
| :--- | :--- |
| [01 · Product judgment](lessons/hour-late.md) | Turn a complaint into a specification and cut the wrong feature. |
| [02 · Models and evidence](lessons/model-agent.md) | Read a tool call, decode a launch post, and see past a benchmark. |
| [03 · Directing agents](lessons/brief.md) | Manage context, costs, permissions, and parallel work. |
| [04 · Software fundamentals](lessons/follow-data.md) | Trace a request, choose storage, and recover a working version. |
| [05 · Design and engineering review](lessons/hierarchy.md) | Critique an interface, inspect a change, and challenge a passing test. |
| [06 · Reliability and access](lessons/waiting.md) | Reason about slow requests, double bookings, and private data. |
| [07 · Release and ownership](lessons/release.md) | Plan a rollout, spot a failure, and recover a working version. |
| [08 · Independent project](lessons/own-brief.md) | Start with a real need, deliver your product, and defend a release decision. |

[Full curriculum](CURRICULUM.md) · [Toolkit](toolkit/README.md) · [Case library](cases/README.md) · [Field guide](references/field-guide.md) · [Model comparison](field-notes/2026-12-25.md)

## Projects

The print desk, equipment desk, and events board run in a browser. The [calendar](labs/calendar/README.md) and [billing](labs/studio/README.md) labs use Node.js 22 or newer. Both include worked examples you can read without installing anything.

### [Start a print tool from an empty folder](labs/print-desk/README.md)

Two copies of a three-page guide need four sheets when printed double-sided. Build a tool with an agent, run 17 checks in your browser, and investigate how a correct calculation can still mislead an operator.

### [Build an events board](labs/board/README.md)

A drawing class advertises free admission but requires $30 in materials. Should it appear in a search for free events? Define the rule, direct an agent to implement it, and watch someone use the filter.

### [Run the equipment desk](labs/equipment/README.md)

Compare two layouts for the same cameras. Follow a keyboard user through a failed hold, then use an optional Python experiment to see how two borrowers can claim the last kit.

### [Review a billing system](lessons/studio.md)

A studio’s billing tool flags $3,100 in overdue invoices. A payment is pending, a customer disputes a charge, and the bank feed can go stale. Audit the report and decide which actions, if any, the agent should be allowed to take.

### [Build your own product](lessons/own-brief.md)

Start with an empty folder and a problem you observed. Use the [working brief](toolkit/brief.md), [session handoff](toolkit/handoff.md), and [independent review sheet](toolkit/review.md) here or in your next project.

## Bring your own agent

Open the [tutor guide](skills/agent-native/SKILL.md) with your coding agent or paste this into a session with the course open.

> Start with the lesson that matches what I’m building. Explain the concept in plain language. When there’s a decision, let me make the call before revealing the outcome. When we change something, show me how to verify it.

<details>
<summary><strong>Choose a shorter route</strong></summary>

- **New to the ecosystem** · [Models and tools](lessons/model-agent.md) · [GitHub, Hugging Face, and YC](lessons/decode-a-launch.md) · [Who runs the app?](references/ecosystem.md) · [Model selection](lessons/evaluation.md)
- **Spending too much on retries** · [A better brief](lessons/brief.md) · [Token costs](lessons/context-cost.md) · [Compare runs](toolkit/trials.md)
- **An assistant gives a wrong answer** · [How generation works](lessons/next-token.md) · [Which policy did it read?](lessons/retrieval.md) · [Search experiment](cases/search/README.md)
- **Directing several agents** · [When to intervene](lessons/agent-run.md) · [Access review](toolkit/access.md) · [Parallel work](toolkit/parallel.md)
- **Shipping a first product** · [Checkpoint](lessons/checkpoint.md) · [Design review](lessons/design.md) · [Release](lessons/release.md) · [Recovery](lessons/ownership.md)

</details>

## Sources and contributions

The [research library](references/README.md) pairs the lessons with engineering incident reports, books, open courses, and timestamped talks by Lauren Tan, Lydia Hallie, and Y Combinator’s Gustaf Alströmer.

Found a case our explanation misses? [Open an issue](https://github.com/preferedev/agent-native/issues/new) with the lesson, the example, and what you expected. Read the [contributor guide](CONTRIBUTING.md) to propose a change.

<p align="center">
  <a href="LICENSES/CC-BY-4.0.txt">CC BY 4.0</a> &nbsp; · &nbsp;
  <a href="LICENSES/MIT.txt">MIT</a> &nbsp; · &nbsp;
  <a href="LICENSE.md">Reuse and branding</a>
</p>
