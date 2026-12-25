# Estimate the cost of an outcome

[Operating cost example](../lessons/costs.md) · [Token measurement](../lessons/context-cost.md) · [Agent trial sheet](trials.md)

Pick an outcome and a period. For example, one confirmed reservation and one month of service. Record the date, currency and source of each rate. Mark an unknown rate as unknown.

| Item | Who pays? | Unit and included amount | Quiet month | Expected month | Busy month |
| --- | --- | --- | --- | --- | --- |
| Development subscriptions and agents | | | | | |
| Domain, host and reserved capacity | | | | | |
| Storage and backups | | | | | |
| Requests, compute and data sent out | | | | | |
| Model input, output and tools | | | | | |
| Messages and other external actions | | | | | |
| Human review and recovery time | | | | | |

For a flat usage rate, subtract the included units from usage, floor the result at zero and multiply by price per unit. Apply shared allowances once. For tiered pricing, calculate each band separately. Add mandatory minimums according to the plan. Record the cash renewal date separately from an averaged cost.

Include scheduled work, retries and failed attempts. Divide the total operating cost by completed outcomes when there are any. When none complete, report the spend and the failure. Keep review time in hours unless you have agreed on a conversion to dollars.

What is the first limit likely to bind? Who gets the alert? What remains usable if it is reached? Compare the first bill with the estimate and explain the largest discrepancy.
