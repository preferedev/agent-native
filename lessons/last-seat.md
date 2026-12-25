---
id: last-seat
---

# Who gets the last seat?

[Course map](../CURRICULUM.md) · [Previous lesson](waiting.md)

Sketch night has one seat left. Maya and Leo tap **Reserve** on different phones. Both get a confirmation. The organizer has one chair.

The agent offers to disable the button after the first tap. **Would you approve the fix?** Describe what each phone knows when the button is pressed.

## Follow the two requests

The *frontend* is the screen each person uses. Each phone sends a request to the *backend*, the service responsible for bookings. It stores shared records in a *database*. A request can take long enough for another one to start before it finishes. That overlap is called *concurrency*.

| Moment | Maya’s request | Leo’s request | Seats left in the database |
| --- | --- | --- | --- |
| 1 | Reads one seat left | | 1 |
| 2 | | Reads one seat left | 1 |
| 3 | Writes zero and confirms | | 0 |
| 4 | | Writes zero and confirms | 0 |

**Which number makes this bug easy to miss?**

<details>
<summary>Inspect the damage</summary>

Zero looks correct. A check that the seat count never goes negative would pass. But two people have confirmations. Count the bookings too.

Disabling a button can reduce repeated taps on one phone. Leo’s phone has its own button and can still send a request.

</details>

## Give the agent a rule

Write a sentence that must stay true even when both phones send requests together. Engineers call this an *invariant*. Your sentence should tell the agent how to decide whether a change worked.

<details>
<summary>Compare with the organizer’s rule</summary>

> For a one-seat event, at most one person can have a confirmed booking. Only show success after the booking is saved.

One approach is to put the check and the reservation together in the shared database. The first request claims the seat only if it’s still available. A competing request must respect that claim. If saving the booking fails, the seat should become available again.

For a single assigned seat, the database can also enforce a rule that the same event and seat can only appear once among active bookings. You don’t need to memorize the syntax to ask which rule the database actually enforces.

</details>

## Test the fix

Your agent reports, “I tried twice. The first person got the seat and the second saw Sold out.”

**What evidence is missing?** Ask for a test that could expose the original failure, using fake accounts and a practice database.

<details>
<summary>One way to challenge the report</summary>

> Start with one seat. On the old version, pause both requests after they read availability so we can reproduce the double booking. On the new version, send the requests together. Show both responses, the saved bookings and the seats left. Explain what prevents a second claim even if the timing changes.

Two attempts in sequence miss the overlap. One successful concurrent run is encouraging. Understanding how the shared rule is enforced tells you why it should hold on the next run too.

</details>

## Change one assumption

Maya gets the seat but her phone loses the response. She taps again. Her phone now says “Sold out.”

What should she see? What would the service need to remember?

<details>
<summary>Think like the person holding the ticket</summary>

Maya needs her original confirmation. The service could recognize the repeat request by a unique identifier and return its saved outcome to the same signed-in person. Handling a repeated request without creating another booking is an example of *idempotency*.

</details>

**Save your work.** Keep your rule, a test that checks it and the reason a button alone cannot protect a shared seat.

[Explore database constraints in PostgreSQL](https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-UNIQUE-CONSTRAINTS)

[Next lesson · The draft is hidden. Who can read it?](permissions.md)
