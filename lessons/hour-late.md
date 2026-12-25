---
id: hour-late
---

# The tests passed. You missed the show.

[Course home](../README.md) · No setup required

You and a coding agent built a site that lists local events. A visitor taps **Add to calendar** for a 6 pm sketch night in New York. Their calendar says 7 pm. They arrive as everyone is packing up.

Your agent replies, “All tests pass. I can replace the calendar library if you want.”

**You have one more message before the agent starts editing. What do you send?** Write it down. Keep it short if you like.

## Ask for the first place the time goes wrong

A coding agent can read files, change them and run checks when you give it the right tools and permissions. For now, you only need it to look.

> Reproduce the July report. Show the saved time, the exported time and what the calendar displays in New York. Compare with one event that works. Leave the files alone.

Here’s the evidence. Both devices use New York time.

| Event | Saved at the venue | Calendar file, in UTC | Calendar at the venue |
| --- | --- | --- | --- |
| Open studio, January | 6 pm | 11 pm | 6 pm |
| Sketch night, July | 6 pm | 11 pm | 7 pm |

UTC is a shared clock. In January, New York is five hours behind it. In July, daylight saving time puts New York four hours behind.

**What should the file say for July? Which part of the app would you investigate first?**

<details>
<summary>Check your reasoning</summary>

Six plus four gives **10 pm UTC**. The July file already says 11 pm UTC. The calendar reads that correctly as 7 pm in New York. Changing how the website displays the event would leave the faulty file intact.

The two rows suggest a fixed offset. We can check that guess by reading the [small export function](../labs/calendar/export.mjs). Look for the five-hour offset. Now compare it with the two offsets in the [saved events](../labs/calendar/events.mjs).

</details>

## What did the green check prove?

The agent shows you its [only test](../labs/calendar/export.test.mjs). It checks Open studio in January. It passes.

An automated test asks a specific question about the software. Here, that question was “Does the January event export as 11 pm UTC?” A passing result answers exactly that question.

**Give your agent a way to prove it fixed July without breaking January.** Decide what evidence you want before opening the example.

<details>
<summary>One possible brief</summary>

> Add a July check expecting 10 pm UTC. Run it against the current exporter and show it failing. Then use the offset saved on each event. Keep the January check, show both results, and preview the two calendar entries. Ask me before adding any dependency.

A *dependency* is outside software your project relies on. The information needed here is already in the event. A new library would give you more software to maintain without addressing the missing test.

</details>

[Try the calendar lab](../labs/calendar/README.md) if you want to see the failure and repair it with your agent. You can also continue with the evidence above.

## What was worth spending tokens on?

A token is a small piece of text the model reads or produces. Repeated requests, irrelevant files and long replies can all add to the bill. A brief request like “try again” can still lead to a costly rewrite.

Look back at your first message. Did it help the agent tell two possible causes apart? Did it say when to stop? Trim anything that doesn’t change the work. Keep the evidence that tells you whether you’re done.

## One last report

A visitor says the listing itself now shows 7 pm. The organizer confirms they entered 6 pm. Would you send the same fix?

<details>
<summary>Compare your next move</summary>

First check the stored record and the location used by the listing. The symptom appears before anyone taps **Add to calendar**. A second export change might never affect what the visitor sees.

</details>

**Save your work.** Keep your revised message and one sentence explaining why the original test could pass. You’re ready to move on when you can name the first wrong value and a check that would have caught it.

[Next lesson · Who actually gets the recording?](decode-a-launch.md)
