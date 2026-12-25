---
id: problem
---

# Would you build the map?

[Course map](../CURRICULUM.md) · [Previous lesson](hour-late.md)

You have enough time for one improvement to a [local events board](../labs/board/README.md). Three friends say a map would look great. Your agent can add one. You could start now.

Before deciding, ask one of them about last Friday. Which question gives you a reason to change what you build?

1. Would a map make this more useful?
2. Can you show me how you picked an event last Friday?
3. Should I use a map or a search box?

<details>
<summary>Listen to the reply to the second question</summary>

> I sent my sister a free drawing class. She was already on the bus when I saw the materials fee in the registration form. We turned around. Now I message the organizer first.

The person has already spent time and money on this problem. A map might have helped with directions. It would have sent her to the wrong event faster.

One interview gives you a problem to investigate. It cannot tell you how widespread the problem is.

</details>

## Write a promise you can test

Try finishing this sentence in your own words.

> When someone has no money for admission or materials, the board should…

Now make a decision for each listing. These are the records in the starter.

| Event | Entry | Required materials | Include in the free results? |
| --- | --- | --- | --- |
| Sketch night | $0 | $30 | |
| Poetry circle | $0 | $0 | |
| Street theater | $50 | $0 | |
| Print workshop | $0 | Unknown | |

<details>
<summary>Compare product decisions</summary>

I would show Poetry circle alone. I would keep the workshop in the full list with a visible warning about its unconfirmed cost. Unknown is useful information. Calling it free breaks the promise.

That decision immediately gives you a small first release. Keep the area selector, add a free filter, and leave maps for later. You can ask the original visitor to try it without explaining the controls.

</details>

## Test the idea before paying for code

Ask someone to choose an event using the table. Give them the constraint without pointing at a column. Listen for what they check. If they ask about bus fare, decide whether the promise includes travel. A label such as “No entry or materials fee” sets a more precise expectation than “Costs nothing.”

## Try the YC interview exercise

In [Gustaf Alströmer’s YC session at 14:37](https://www.youtube.com/watch?v=z1iF1c8w5Lg&t=877s), he discusses watching someone use a prototype. Compare “Click the area selector and choose Park Slope” with “You have no money for entry or materials. Find something in Park Slope.” Only the second task tells you whether the visitor can discover the controls. Use it after you build the filter. [Read the session transcript](https://www.ycombinator.com/library/Iq-how-to-talk-to-users).

**Keep your first product decision.** Record the person, the problem, the rule for unknown fees, and the feature you cut. Add one finding that would make you abandon the idea. For example, if organizers never know materials costs in advance, collecting better information might help more than adding a filter.

[Further reading on observing a task](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing) · [Interview sources](../references/README.md)

[Next lesson · Did it open the file?](model-agent.md)
