![](../assets/lessons/follow-data.png)

# Is an unknown price free?

[Course map](../CURRICULUM.md) · [Previous lesson](delegate.md)

Your agent says the filter works. You choose Park Slope and turn on the free filter. Print workshop appears under a label that says “Price unconfirmed.”

## How a program finds a price

A *list* keeps items in order. “The fourth event” means something different after you sort the list. That’s why each event has a stable identifier. The print workshop keeps the ID `print` wherever it appears.

Inside each event, a name points to a value. In Python, a dictionary can represent that relationship. In the [JavaScript starter](../labs/board/site/events.js), each event is an object. Looking up `materials` on the workshop gives you its materials cost, regardless of which field appears first.

| Name | Value for Print workshop | Meaning |
| --- | --- | --- |
| id | print | A short identity that stays the same if the title changes |
| area | Park Slope | Text used to select a neighborhood |
| entry | 0 | A number. The venue charges nothing to get in. |
| materials | null | The organizer has yet to confirm the cost. |

The type matters. The number zero means the organizer confirmed a price. The value `null` represents missing information in this project. Text like `"0"` would be a third case. A program comparing numbers may treat that text differently.

## Trace a click

Your current choices are the page’s *state*. When a choice changes, the browser tells the program. The program runs a *function*, a named piece of work. In [the starter](../labs/board/site/board.js), the function named `render` checks each event against the selected area and writes one line per match.

A *condition* is a rule the program evaluates to decide what happens next. An agent might translate “show free events” into “entry equals zero.” That condition includes Sketch night, which charges for materials, and Print workshop, which has an unknown fee.

The label can still say “Price unconfirmed” because the label and the filter ask different questions. The [browser experiment](../labs/board/findings.md) showed exactly that disagreement. Once the filter required both fees to be confirmed zero, only Poetry circle remained.

## What changes when the records come from a server?

The starter keeps events in a file. A larger app might store them in a database. The browser asks a server for events through an API. The server can send a list in JSON, a text format for structured data.

A missing field and an explicit `null` can mean different things. If a server omits the materials field, it might be running an older version that never collected that information. Either way, the board lacks evidence of a zero fee.

A builder who understands this can give a precise instruction in plain language.

> Show an event as free only when both mandatory fees are confirmed zero. If a fee is missing or unknown, label the price unconfirmed and keep it out of the free results.

[MDN guide to JSON and structured data](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON)

[Next lesson · Where did the save go?](request.md)
