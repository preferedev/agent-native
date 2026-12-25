<h1 align="center">
  <a href="lessons/hour-late.md">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/readme/cover-dark.png">
      <img src="assets/cover.png" width="100%" alt="Agent Native · Build software with AI agents">
    </picture>
  </a>
</h1>

<p align="center">
  <a href="lessons/hour-late.md"><strong>Start here</strong></a> &nbsp; · &nbsp;
  <a href="CURRICULUM.md">27 lessons</a> &nbsp; · &nbsp;
  <a href="PROGRESS.md">Notebook</a>
</p>

**Agent Native** is a free, open-source course in building software with coding agents. Learn how to choose what to build, direct the work, and judge whether a product is ready for real users.

No programming background required. Read at your own pace, right here on GitHub.

## Your agent says it’s ready. Would you ship it?

The tests pass, but a visitor adds a 6 pm event to their calendar and arrives an hour late. Your agent offers to replace the calendar library. You have one message before it starts editing.

<details>
<summary><strong>What would you ask it to check first?</strong></summary>

> Trace one July event. Show the time saved by the organizer, the time exported to the calendar, and the time displayed in New York. Compare it with a January event that works. Leave the files unchanged.

In July, 6 pm in New York is 10 pm UTC. The file says 11 pm UTC. The phone is reading the file correctly. Replacing the calendar library could leave the faulty calculation untouched.

[See why the test passed](lessons/hour-late.md) or [try the broken exporter](labs/calendar/README.md).

</details>

<p align="center">
  <a href="lessons/hour-late.md"><img width="32%" alt="Debugging · The tests passed" src="assets/readme/debug.png"></a>
  <a href="lessons/decode-a-launch.md"><img width="32%" alt="Privacy · Who gets the audio?" src="assets/readme/privacy.png"></a>
  <a href="lessons/last-seat.md"><img width="32%" alt="Concurrency · One seat, two tickets" src="assets/readme/seats.png"></a>
</p>

## Inside the field guide

Seven parts, 27 lessons, three labs. Follow the sequence or go straight to a decision you’re facing.

| Part | What you’ll learn |
| :--- | :--- |
| [01 · Product judgment](lessons/hour-late.md) | Turn a complaint into a specification and cut the wrong feature. |
| [02 · Models and evidence](lessons/model-agent.md) | Read a tool call, decode a launch post, and see past a benchmark. |
| [03 · Directing agents](lessons/brief.md) | Manage context, costs, permissions, and parallel work. |
| [04 · Software fundamentals](lessons/follow-data.md) | Trace a request, choose storage, and recover a working version. |
| [05 · Design and review](lessons/hierarchy.md) | Critique an interface, inspect a change, and challenge a passing test. |
| [06 · Reliability and access](lessons/waiting.md) | Reason about slow requests, double bookings, and private data. |
| [07 · Release and ownership](lessons/release.md) | Ship a product, detect a failure, and make a release decision. |

[Full curriculum](CURRICULUM.md) · [Field guide](references/field-guide.md) · [Model comparison](field-notes/2026-12-25.md)

## Two projects, different stakes

### [Build an events board](labs/board/README.md)

A drawing class offers free admission and charges $30 for materials. Design a filter someone can trust before spending an hour on a bus. You’ll work with an agent on a small browser app, test it with a visitor, and deliver a working version.

### [Review a billing system](lessons/studio.md)

A studio’s new report flags $3,100 in overdue invoices. Some customers have paid, others have open disputes, and the bank feed can go stale. Decide which customers belong on the list and whether the system should be allowed to contact anyone.

The events board runs in a browser. The [calendar](labs/calendar/README.md) and [billing](labs/studio/README.md) labs use Node.js 22 or newer. Both include worked examples you can read without installing anything.

## Bring your own agent

Open the [tutor guide](skills/agent-native/SKILL.md) with your coding agent or paste this into a session with the course open.

> Start with the lesson that matches what I’m building. Explain the concept in plain language. When there’s a decision, let me make the call before revealing the outcome. When we change something, show me how to verify it.

<details>
<summary><strong>Choose a shorter route</strong></summary>

- **New to the ecosystem** · [Models and tools](lessons/model-agent.md) · [GitHub, Hugging Face, and YC](lessons/decode-a-launch.md) · [Model selection](lessons/evaluation.md)
- **Spending too much on retries** · [A better brief](lessons/brief.md) · [Session handoffs](lessons/context.md) · [Verification](lessons/verification.md)
- **Shipping a first product** · [Checkpoint](lessons/checkpoint.md) · [Design review](lessons/design.md) · [Release](lessons/release.md) · [Recovery](lessons/ownership.md)

</details>

## Sources and contributions

The [research library](references/README.md) pairs the lessons with engineering incident reports, books, open courses, and timestamped talks by Lauren Tan, Lydia Hallie, and Y Combinator’s Gustaf Alströmer.

Found a case our explanation misses? [Open an issue](https://github.com/preferedev/agent-native/issues/new) with the lesson, the example, and what you expected. Read the [contributor guide](CONTRIBUTING.md) to propose a change.

[![Agent Native · Return to the course map](assets/readme/colophon.png)](CURRICULUM.md)

<p align="center">
  <a href="LICENSES/CC-BY-4.0.txt">CC BY 4.0</a> &nbsp; · &nbsp;
  <a href="LICENSES/MIT.txt">MIT</a> &nbsp; · &nbsp;
  <a href="LICENSE.md">Reuse and branding</a>
</p>
