![](../assets/lessons/spec.png)

# A specification that survives the first exception

[Course map](../CURRICULUM.md) · [Previous lesson](problem.md)

At 10 in the morning the organizer says “Make a list of everyone who still owes us money.” At 4 in the afternoon your agent shows you an email campaign ready to send.

A list would have exposed a mistake to one employee. Sending a reminder exposes it to a customer. Somewhere between those two sentences the agent made a product decision.

We’ll follow this second project, a billing tool for a small studio, through the course. It illustrates a problem with a long life in software. A phrase that makes perfect sense in conversation can hide several incompatible rules.

## Give the same request to two competent people

The studio sells workshops on credit. It’s Friday morning. Maya, who runs accounts, wants to know who needs a reminder. The following records are fictional.

| Invoice | Amount billed | Payments recorded | Due | Other information |
| --- | ---: | ---: | --- | --- |
| A | $800 | $0 | Yesterday | The customer disputes the charge |
| B | $800 | $500 | Yesterday | The remaining balance is agreed |
| C | $800 | $0 | Today | Payment is allowed until closing |
| D | $800 | $0 | Yesterday | A bank transfer is awaiting confirmation |

An engineer building a **balance report** can justify including all four rows. The studio has an outstanding balance on each invoice. Maya’s colleague preparing a **contact list** would choose B alone. A reminder to D could arrive while a transfer is clearing. The dispute on A calls for a conversation with the account owner.

Neither person needed a better synonym for “owes.” They needed to know **what happens because of the answer**.

## Find the decision before writing the prompt

One question changes the brief more than a page of technical instructions.

> What did you do with this list the last time you made it?

Maya explains that she checked the bank feed, put disputed invoices aside, and drafted individual reminders. She still wants to review each draft. Last week the bank feed was a day behind. She spotted that because every payment seemed to stop at once.

That last detail affects what the software should do when information is missing. It’s also a reason to ask about a real incident before choosing an architecture.

## Turn the explanation into a contract

A good specification lets two people independently sort the same records and explain any disagreement. Here’s a first version after the studio confirms the policy.

**Outcome.** Maya opens a private list of overdue invoices worth reviewing. Each row shows the invoice, remaining balance, and reason for inclusion. Nothing contacts a customer.

**Rules.** Use the studio’s local date. A bill due today becomes overdue tomorrow. Subtract confirmed payments. Place disputes, pending transfers, and incomplete records in a separate review list. If the payment feed is stale, pause the entire run and show its last refresh time.

**Acceptance examples.** B appears with $300 outstanding. A and D need review. C is due today. A second run with the same inputs creates no extra drafts.

**Unresolved decision.** How old is too old for the bank feed? The agent can suggest a threshold and explain the trade-off. Maya owns the decision because her team knows the bank’s publishing schedule and the cost of a false reminder.

The specification still leaves room for engineering judgment. A small private report may be enough. The agent can propose storage and layout once it knows which decisions the product must support.

## The exception that changes the design

Maya adds one fact. One customer can have several invoices, and a transfer sometimes covers two of them.

An early design stored a single paid flag on each customer. That flag cannot express “B is partly paid and C isn’t due.” It would take a guess to produce a customer-level reminder. Now the team needs a way to associate payments with invoices, or a rule that sends uncertain matches to a person.

The most useful instruction at this point is a question.

> Show me the smallest pair of records the proposed design cannot represent. Explain which business decision would become impossible. Wait before changing the data model.

A model that handles the example is a starting point. Each exception is worth keeping only if it changes a rule, the information the product needs, or the consequence of being wrong.

## How much detail is enough?

For a typo, point to the text and say what to replace. For a price filter, a few examples settle most of the ambiguity. For a product that contacts customers, define authority and failure behavior before the first implementation. The cost of being wrong determines how much work belongs in the brief.

[Further reading · GOV.UK on user needs and acceptance criteria](https://www.gov.uk/service-manual/agile-delivery/writing-user-stories)

[Next lesson · Did it open the file?](model-agent.md)
