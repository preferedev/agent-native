# Three pages, two copies, how many sheets?

[Course map](../CURRICULUM.md) · [Previous lesson](checkpoint.md)

A print shop is preparing two copies of a three-page safety guide. The printer can print on both sides. Your agent estimates three sheets. The operator reaches for four.

Before you inspect the implementation, try handing each customer their copy.

## Find the boundary

The operator confirms that each copy starts on a fresh sheet. Here is what the printer produces.

| Sheet | Front | Back |
| --- | --- | --- |
| 1 | First copy, page 1 | First copy, page 2 |
| 2 | First copy, page 3 | Blank |
| 3 | Second copy, page 1 | Second copy, page 2 |
| 4 | Second copy, page 3 | Blank |

The agent counted all six printed sides together. That works if a continuous document can span sheets. Here the back of sheet 2 belongs to the first customer. You can’t give it to the second.

The mistake was deciding **when to round up**. First work out the sheets for one complete copy. Round up any fraction because the printer needs a whole sheet. Then multiply by the number of copies. For single-sided printing, each page needs its own sheet.

Now change the order to four pages and two copies, still double-sided. Both approaches give four sheets. A demonstration with that order could make the original mistake invisible.

## Decide what to build

The operator needs to know whether the tray holds enough paper. The documents stay on a separate machine. Page count, copies and print mode are available at the counter.

An agent suggests a PDF upload so it can count pages automatically. That would move documents to another device and require a way to read them. For this pilot, the operator can enter the count. Revisit the upload decision if observing real orders shows that transcription errors dominate.

Use your [first session folder](first-session.md) or create an empty local folder. Give the agent the [print desk contract](../labs/print-desk/README.md). Ask for a plan and the smallest order that would distinguish the two calculations. Review that example before allowing edits.

## Read the boundary between the screen and the calculation

A *function* is a named operation. A caller supplies its inputs, called arguments, and receives a return value. This project gives the calculation a name so a separate page can ask it the same question as the interface.

```js
sheetsNeeded(3, 2, "double")
```

Read that as “three pages per copy, two copies, double-sided.” The expected return value is the number `4`. The browser can display “4 sheets.” Another program could use the number to compare the order with the paper supply.

The agreed name, input order, allowed values and response are the function’s *interface*. The agent can change its implementation without changing any of those promises.

Why insist on a number? Imagine the tray holds 100 sheets. The number 20 is smaller than 100. If a program compares the strings `"20"` and `"100"` as text, the first characters decide the order. The character 2 sorts after 1. A display label is a poor input to a numeric comparison.

## Run two different checks

Open the finished page and try the original order. Then follow the [separate calculation check](../labs/print-desk/README.md). It calls the function without touching the form. Keep the two observations separate.

| What happened | What to inspect first |
| --- | --- |
| Both return three | Ask where the implementation rounds up and which function the page calls. |
| The check returns four. The page shows three. | Inspect the values the form sends and whether it uses the shared function. |
| Both return four | Try a new odd page count and more than one copy. Test an empty input. |

If an example fails, save the order and the result before another attempt. That record gives the next session an exact starting point. Save a copy of the working version when you have one.

Leave the interface open for a later [handoff exercise](handoff.md). A correct calculation can still leave the operator holding the wrong answer.

[MDN on rounding up](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/ceil) · [See the role of a function in the board](follow-data.md)

[Next lesson · Which price will they remember?](hierarchy.md)
