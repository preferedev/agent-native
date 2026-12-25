![](../assets/lessons/delivery.png)

# The email was sent. The request timed out.

[Course map](../CURRICULUM.md) · [Previous lesson](last-seat.md)

The studio has approved a reminder for invoice B. Its service asks a delivery provider to send the message. After ten seconds the service stops waiting. The screen says “Failed.” Maya presses Send again.

A customer receives two emails.

The timeout establishes that the studio did not receive a usable answer before its deadline. The provider may already have accepted the first request. That gap between what happened and what the caller knows drives much of the design of reliable systems.

![The provider accepts a job two seconds after the request. The reply is lost, and eight seconds later the studio times out.](../assets/figures/delivery.png)

## Three histories with the same symptom

| What happened | What the studio saw | Risk of retrying |
| --- | --- | --- |
| The request never reached the provider | Timeout | A retry could be the first successful send |
| The provider accepted the email but the reply was lost | Timeout | A fresh send could duplicate it |
| The provider is still processing the request | Timeout | Two attempts could overlap |

A fast retry helps in the first case. It can make the others worse. The studio needs a way to describe **which operation** it wants completed, even across attempts.

## Give the business action an identity

Maya approves the first overdue notice on invoice B. The studio saves an action ID for that approval. The same ID travels with every retry of that action. A second overdue notice approved next month would get a different ID.

An *idempotency key* lets a supporting provider recognize repeated attempts at the same operation. Under its documented rules, it can return an earlier result or prevent a second effect. The exact behavior matters. Some providers retain keys for a limited period. Others offer a lookup by reference or no such protection.

An agent that generates a new key for every retry has given every attempt a different identity. An agent that uses only the customer ID may accidentally suppress all future reminders to that customer. The right identity follows the action the business approved.

Before relying on this mechanism, check the real provider’s documentation. [Stripe’s API](https://docs.stripe.com/api/idempotent_requests) is a useful example of a documented contract. Its rules do not automatically apply to an email service.

## Why a queue helps, and where it stops helping

An app can save a job for background processing and respond to Maya immediately. A *queue* holds pending work. A *worker* takes a job and tries to complete it. The interface can say “Queued” and show progress without making someone wait for the provider.

Now imagine the app saves the approval and crashes before adding the job. An approval exists that will never produce a message. Reverse the order and the worker might send an unapproved message.

One solution is to store the approval and a record of the intended job together in one database transaction. Both become durable together. A worker can later pick up the record. Engineers call this the *transactional outbox* pattern. It solves the missing handoff between the studio’s own records.

It cannot undo an email. If the worker crashes after the provider accepts the message but before the worker records success, the ambiguity returns. That is why the provider’s duplicate protection or a reliable reconciliation process still matters.

## How long should you keep trying?

An unavailable service handling a thousand clients can face a second thousand requests if every client retries immediately. Waiting progressively longer between attempts is called *backoff*. Adding a little random variation, called *jitter*, spreads those attempts over time. Set a limit. Repeating a request with an invalid address until tomorrow wastes capacity.

A delay creates another question. The customer could pay while the reminder sits in the queue. Before attempting a new send, check whether the balance and approval still justify it. A pending retry of an ambiguous earlier action may need reconciliation first.

For a studio sending twelve reminders a month, a private review list with a person checking ambiguous results may be a better choice. A queue earns its complexity when delivery volume, delays, or recovery requirements justify operating it.

## What the interface should say

“Queued,” “accepted by provider,” and “delivered” make different promises. A provider can accept an email that later bounces. A timeout can leave acceptance unknown. A good interface gives Maya a way to check status without accidentally ordering a second send.

[AWS on retries and timeouts](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) · [AWS on the transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)

[Next lesson · The draft is hidden. Who can read it?](permissions.md)
