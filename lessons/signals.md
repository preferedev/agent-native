![](../assets/lessons/signals.png)

# The dashboard is green. Customers disagree.

[Course map](../CURRICULUM.md) · [Previous lesson](release.md)

The studio released a new version of its billing report. Every page request succeeded. The dashboard shows an average response time of 240 milliseconds. Maya says the review list is empty and nobody has paid since yesterday.

Does the service work?

## Decide which promise you’re measuring

A system can answer every request correctly according to its code and still present a dangerously incomplete report. Look at three observations from the same fictional morning.

| Observation | Yesterday | Today |
| --- | ---: | ---: |
| Successful report requests | 100% | 100% |
| Invoices read during the import | 412 | 417 |
| Age of latest confirmed payment feed | 11 minutes | 26 hours |

The application is available. The invoice feed is still moving. The payment feed deserves attention. The first action is to prevent the stale report from generating reminders. The team can investigate the import without exposing customers to a known risk.

Even “age of last payment” and “age of last successful feed refresh” are different. A quiet Sunday can produce no payments with a healthy feed. Record when the source confirmed that its data was current.

## What different evidence tells you

**Metrics** are measurements over time. A count of failed imports, the oldest pending job, and the time to first useful result give you a way to see when an abnormal pattern began.

**Logs** record individual events. A useful entry might say “Payment import, run 184, source unavailable, retry scheduled.” A log entry containing every customer’s invoice or access token would create a second problem. Use references that authorized staff can look up when necessary.

**A trace** connects steps that belong to one request or job. The report request might spend 30 milliseconds in the app, 120 reading invoices, and 900 waiting on a remote service. A shared identifier helps you follow the same request across those components. Summing every duration can overstate the elapsed time if some steps overlap.

For a static events board, checking that the live page loads and shows a known public event might give you more value than installing a full monitoring platform.

## Why the average fooled the team

Imagine 100 requests. Ninety finish in 100 milliseconds. Ten take 1,500 milliseconds. The average is 240 milliseconds. A person making one of those ten requests waits more than six times as long.

The 95th percentile is a way to look near the slow end. Sort the 100 requests by duration. In this example the 95th takes 1,500 milliseconds. Splitting the data by version, region, or device can show whether the same group is always affected. Be careful with a percentile drawn from very few requests.

A slow request and a stale answer are separate problems. More servers might improve one and have no effect on the other.

## Make an alert worth waking up for

Before asking an agent to add an alert, finish the sentence “When this fires, the person on duty should…” If nobody can name an action, a chart or a lower-priority report may be enough.

For the studio, the owner sets a freshness limit against the bank’s published schedule. Crossing it stops reminder preparation, labels the report, and tells the person responsible for imports. Recovery includes checking the missing interval. A green latest import alone does not prove that yesterday’s payments were recovered.

## A safer rollout

A *canary* sends a small share of work through the new version while the rest stays on the old version. Compare meaningful outcomes before expanding. For a report, the team can go one step further. Run both versions on the same frozen data with all sending disabled. Investigate differences in who would be contacted.

If the two versions read different moments of live data, the comparison may blame the release for a legitimate payment. Controlling the inputs makes the result interpretable.

[Google SRE on monitoring](https://sre.google/sre-book/monitoring-distributed-systems/) · [How to use a canary release](https://sre.google/workbook/canarying-releases/)

[Next lesson · A good release breaks on Friday](ownership.md)
