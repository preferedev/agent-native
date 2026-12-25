---
id: follow-data
---

# Is an unknown price free?

[Course map](../CURRICULUM.md) · [Previous lesson](checkpoint.md)

Your agent says the filter works. You choose Park Slope and turn on the free filter. Print workshop appears under a label that says “Price unconfirmed.”

Can you describe the bug without knowing JavaScript?

## Read one record

Open [the four sample events](../labs/board/site/events.js). The outer square brackets hold a *list*, a collection in order. Each event groups names with values. Python calls this kind of structure a dictionary. In this JavaScript file it’s an object. A value sits under a name, like a phone number under a contact’s name.

| Name | Value for Print workshop | Meaning |
| --- | --- | --- |
| id | print | A short identity that stays the same if the title changes |
| area | Park Slope | Text used to select a neighborhood |
| entry | 0 | A number. The venue charges nothing to get in. |
| materials | null | The organizer has yet to confirm the cost. |

The type matters. The number zero means the organizer confirmed a price. The value `null` represents missing information in this project. Text like `"0"` would be a third case. Decide whether the app should accept it before changing a rule.

## Trace a click

Your current choices are the page’s *state*. When a choice changes, the browser tells the program. The program runs a *function*, a named piece of work. In [the starter](../labs/board/site/board.js), find `render`. It checks each event against the selected area and writes one line per match.

Imagine the agent added a condition that reads “Keep any event where the entry fee is zero.”

**Predict the results with all areas selected. Which records disprove the rule?**

<details>
<summary>Walk the list</summary>

Sketch night, Poetry circle, and Print workshop pass that condition. Sketch night requires materials. Print workshop has an unknown fee. Only Poetry circle has two confirmed zeros.

Ask for a check on each required cost. Avoid assuming a missing value means zero. Keep the original area rule in effect as well.

</details>

## Change the source

The current list lives in a file. In a larger app, a server might read records from a database and send them through an API, an agreed way for programs to exchange requests and results. A common format is JSON, which can represent the same list of named values as text.

Suppose the server starts omitting the materials field entirely. What should happen? Write the expected result before asking the agent to test a copy. The safest default for this promise is an unconfirmed price and exclusion from free results. Check the label as well as the filter.

**Keep a trace of one event.** Name its saved value, the rule that selected it, and what the visitor saw. If the rule makes a claim that the label contradicts, you have a reproducible bug.

[MDN guide to JSON and structured data](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON)

[Next lesson · A visitor has one hand free](design.md)
