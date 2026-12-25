# Decide how much system to build

[File or database?](../lessons/architecture.md) · [Model the records](../lessons/schema.md) · [Query plans](../lessons/query.md)

Start with one user action. Describe both the smallest credible design and a design that could handle the next requirement. Use the same inputs for both.

| Question | Smallest option | Alternative |
| --- | --- | --- |
| Who can act and where is that enforced? | | |
| Which record decides the answer? Who can change it? | | |
| What must remain true if two people act together? | | |
| How stale can a read be? What happens on a retry? | | |
| What crosses a network or reaches a model? | | |
| Which cost grows with usage? Which work is fixed? | | |
| What can fail independently? Who restores it? | | |

Describe a normal request from input to visible result. Add one failure between two steps. Can the person tell what happened? Which observation would help you diagnose it?

Write the choice in a sentence. “We can publish a file because one editor approves everything overnight. Revisit when two organizers need to change the same session during the day.” Include the evidence, date, owner and one reason to reject the other design for now.
