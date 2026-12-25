# Friday’s accounts report

[Read the case and the policy first](../../lessons/studio.md)

This is an offline simulation. The inputs are fictional. The program has no delivery integration. Use Node.js 22 or later if you want to run the files. The case also includes the original output for readers working without a runtime.

## Inspect a candidate

Copy this folder outside the course repository. Give the agent only the copy. Keep the original nearby. In a terminal opened in the copy, run these commands or ask your agent to run them.

```sh
node preview.mjs
node --test acceptance.mjs
```

The first command prints the candidate report. The second runs six checks against it. The starter passes the paid-in-full and 30-minute checks. The other four fail by design. Passing the 30-minute example alone says nothing about whether the program checks freshness. Compare the first failure with your own decision before approving a change.

## Agreement for the practice copy

- [friday.json](friday.json) contains the studio’s local business date, the age in minutes of the last confirmed refresh, and invoices in source order. The feed age is a nonnegative integer or null. Each invoice has a unique ID, a valid local due date in YYYY-MM-DD, amounts in whole US dollars or null, and a state of clear, pending, or dispute. Treat dates as local calendar dates. There is no need to consult the system clock.
- [report.mjs](report.mjs) is the only file the agent should edit. Keep the function name and input shape. Return a status of ready or paused, a candidates list of objects with id and balance, and a review list of invoice IDs. Preserve source order within each list. Leave the input unchanged.
- [preview.mjs](preview.mjs) displays the result. [acceptance.mjs](acceptance.mjs) expresses the policy as checks. Neither file needs to change. Use the original checks if an agent edits the tests.

The lab contract keeps the output small so a person can audit it. A real report would also explain each decision and show the last confirmed refresh. An organizer still has to approve contact.

## A test the supplied suite leaves out

After the candidate passes, try a copy of B with a confirmed payment of $900 against $800 billed. The studio has a credit to review under its separate refund policy. This report only considers **positive** balances. It should produce no reminder for B. Try a new invoice ID as well.

Compare the finished implementation with the original. Explain why the test for a stale feed must take precedence over a valid-looking row. Return to the [release review](../../lessons/studio.md) before deciding what you can hand over.
