![](../assets/lessons/last-seat.png)

# Who gets the last seat?

[Course map](../CURRICULUM.md) · [Previous lesson](waiting.md)

Sketch night has one seat left. Maya and Leo tap **Reserve** on different phones. Both get a confirmation. The organizer has one chair.

Your agent offers to disable the button after the first tap. That could stop Maya double-tapping on her phone. Leo has a different phone, with a button that still works.

## Follow the two requests

The *frontend* is the screen each person uses. Each phone sends a request to the *backend*, the service responsible for bookings. It stores shared records in a *database*. A request can take long enough for another one to start before it finishes. That overlap is called *concurrency*.

| Moment | Maya’s request | Leo’s request | Seats left in the database |
| --- | --- | --- | --- |
| 1 | Reads one seat left | | 1 |
| 2 | | Reads one seat left | 1 |
| 3 | Writes zero and confirms | | 0 |
| 4 | | Writes zero and confirms | 0 |

Zero looks right. The system even passes a test that checks whether the seat count ever goes negative. Yet it issued two confirmations. Each request made a decision using a value that the other request could change.

## Why the rule belongs in the shared system

For a one-seat event, at most one person can have a confirmed booking. Engineers call a rule that must always hold an *invariant*. Both phones depend on it. Neither phone can enforce it alone.

The database can combine “is the seat available?” and “claim the seat” into one indivisible operation. That property is called *atomicity*. When the requests compete, one succeeds and the other learns that the seat is gone.

If claiming the seat and saving the booking involve separate changes, a *transaction* can make them succeed or fail together. The database still needs a way to prevent competing claims, such as a rule allowing only one active booking for each seat at an event. Wrapping the original steps in a transaction alone may leave the race intact.

## Why a convincing demo can miss the problem

An agent might reserve the seat, wait for confirmation, and try again. The second person sees “Sold out.” Even the original broken version can pass that test. The failure depends on both requests seeing the same available seat before either finishes.

That gives you a precise question for a review. Did the requests actually overlap, and how many confirmed bookings were saved?

## What if the same person tries twice?

Suppose Maya wins the seat but her phone loses the response. She taps again and sees “Sold out.” The seat rule held, but Maya still thinks she has no ticket.

The service can give each booking attempt an identifier. When the same signed-in person retries that attempt, it can return the saved confirmation. Retrying without creating another booking is an example of *idempotency*. The first rule protects the seat. This one protects the person retrying.

[Explore database constraints in PostgreSQL](https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-UNIQUE-CONSTRAINTS)

[Next lesson · The email was sent. The request timed out.](delivery.md)
