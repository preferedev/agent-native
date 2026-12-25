---
id: hierarchy
---

# Which price will they remember?

[Course map](../CURRICULUM.md) · [Previous lesson](checkpoint.md)

A designer gives you two versions of the same listing. Both contain the title, start time, location, admission fee, and mandatory materials fee. Only one makes it easy to decide whether to get on the bus.

**Version A.** “Free” occupies the price position. A line below the description says “Materials required, $30.”

**Version B.** The price position says “$30 total.” Immediately below it, “Entry is free. Materials cost $30.”

Cover the rest of the screen after glancing at each version. Which amount did you remember? If it was zero, all the information was present and the design still made the wrong claim.

## The order in which information arrives

Visual hierarchy is the order in which a reader notices things. Size helps, but position, weight, alignment, contrast, and the amount of space around an item can all change what reads first.

In the first proposal the word “Free” wins twice. It has the most visual weight, and it sits in the position people scan for a price. The qualification arrives after the decision. In the second, $30 occupies the price position. The explanation sits close enough that the reader can reconcile the amount with the organizer’s claim of free entry.

This is a useful critique because it identifies the consequence of a design decision. “I prefer the second version” gives an agent little to preserve when it adapts the screen to a smaller device.

## What to borrow from a reference

Suppose you admire a travel booking page. Before sharing it with the agent, identify the part that solves a similar problem. Perhaps each route has a fixed departure column, the total price is easy to compare vertically, and extra conditions sit directly under that price.

Your events board could borrow those relationships. A wide desktop table might fail on a phone. A responsive version could put the event name and total on one line when they fit, then allow the total to move below a long title. Keep the explanation attached to its amount.

The same reference becomes less useful for an editorial page about the performers. There the reader has already chosen an event. A portrait, a biography, and a quieter ticket link could be appropriate. Taste depends on knowing which question the screen is answering.

## Give the agent constraints that survive a redesign

A *type scale* is a small set of text sizes with distinct roles. A compact directory might need one size for the page title, one for listings and prices, and one for supporting details. If every row gets its own size to make it fit, two equal pieces of information can look unrelated.

Spacing works the same way. Put less space between a price and its explanation than between two different listings. Start with clear groups. If a row still looks crowded, remove a redundant label before shrinking the type.

Keep important text legible. WCAG’s AA contrast criterion generally requires at least 4.5 to 1 for ordinary text and 3 to 1 for large text. A pale fee disclosure can fail even if the rest of the screen passes. A green badge alone cannot explain whether a payment is optional.

## Review a set of states

The shortest title and a known fee make almost any layout look competent. When you ask for a design proposal, supply difficult content alongside the ideal example.

| Content | What it exposes |
| --- | --- |
| A title that wraps onto three lines | Whether the price remains attached to its event |
| A required fee of $1,250 | Whether the design relies on short amounts |
| A confirmed zero and an unknown price side by side | Whether two different meanings collapse into the same badge |
| A suggested donation of $20 | Whether someone can tell what they must pay |
| A failed request for costs | Whether the page invents a reassuring price |

One useful direction to an agent is “Show me those five cases at phone width with the same type and spacing rules.” That puts you in a position to evaluate the system behind the polished sample.

The next lesson checks how a visitor actually moves through the result. A visually clear price can still sit beside a control nobody can operate.

[GOV.UK spacing guidance](https://design-system.service.gov.uk/styles/spacing/) · [W3C on minimum contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [Design sources](../references/README.md)

[Next lesson · A visitor has one hand free](design.md)
