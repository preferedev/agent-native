# Review a tool connection

[Follow a lookup](../lessons/connectors.md) · [Permission decisions](../lessons/tools.md)

Start with one action you want the agent to perform. Inspect the proposed connection before granting access. Use fictional records in a test account if one is available.

## Identify the boundaries

| Question | Example of a useful answer |
| --- | --- |
| Which question are we trying to answer? | Has this loan already closed? |
| Where does the tool run? | Local connector calling the equipment service over the network |
| Whose authority does it use? | Staff test account limited to the training collection |
| What could the granted access do beyond this request? | Read every record in that collection |
| What leaves the service? | Loan ID, due date, status, last confirmed time |
| Where can that result go? | Host, model provider and any enabled logs |
| What must remain impossible? | Sending a notice or changing a loan |
| How can the connection be revoked? | Remove the grant at the provider and disconnect the host. Confirm access ends. |

## Decide before connecting

If the tool bundles a consequential action with a lookup, ask for a narrower connection or a redacted export. If the destination, account or retention policy remains unknown, keep real records out of the trial.

## Run one controlled check

Use a known test record. Inspect the actual call and returned fields, then compare the assistant’s summary with the record. Try a closed record and an unknown one. A failure to fetch a record must not be reported as a confirmed closure.

Keep the decision, the scope and the reason in your notes. Never paste credentials or raw customer records into a review sheet.
