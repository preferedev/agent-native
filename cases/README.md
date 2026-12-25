# Investigate a failure

[Course map](../CURRICULUM.md) · [Field guide](../references/field-guide.md)

Choose the symptom closest to your problem. Before opening the explanation, name one observation that would rule out your first guess.

| What happened | Evidence you can inspect | Change one fact |
| --- | --- | --- |
| [A calendar reminder is an hour late](../lessons/hour-late.md) | [Run the exporter](../labs/calendar/README.md) for two seasons. | What if the time is already wrong on the listing? |
| [The assistant cites a retired rule](../lessons/search-trial.md) | [Rank eight policies](search/README.md) by word matches or embeddings. | The question has no supported answer. |
| [Two contradictory policies tie](../lessons/modelcard.md) | [Compare the truncated input IDs](search/limit.py) with the uncut rules. | Move the decisive word to the beginning. |
| [The totals agree after a correction](../lessons/reconcile.md) | [Compare two reports](requests/verify.py) against the same daily snapshots. | The desk allows requests to reopen. |
| [One lookup appears on several calls](../lessons/context-cost.md) | [Count the supplied text](context/README.md) for the same three calls. | The selected passage answers yesterday’s question. |
| [Both branches passed but the product broke](../lessons/combined-change.md) | [Replay two changes in a temporary repository](merge.py). | The catalog adds an unfamiliar state. |
| [A paid workshop appears under Free](../lessons/follow-data.md) | [Compare two filters](../labs/board/findings.md) on the same records. | The organizer confirms the missing fee is zero. |
| [The page has a heading but no records](../lessons/page.md) | [Remove one resource at a time](../labs/equipment/README.md) in a practice copy. | The script loads but stops on an error. |
| [Reset remembers an old hold](../lessons/state.md) | [Trace the object that changed](../labs/equipment/desk.js). | Only the list is copied. |
| [The operator ran out of paper](../lessons/handoff.md) | [Check the calculation](../labs/print-desk/README.md) separately from the form. | The estimate stays wrong after submitting again. |
| [A hold fails after the listing loads](../lessons/focus.md) | [Simulate a second borrower](../labs/equipment/README.md) and follow keyboard focus. | Two different kits are available. |
| [Two people hold the same camera](../lessons/claims.md) | [Force the overlapping reads](../labs/equipment/claims.py) and compare replies with the saved holder. | The receipt fails after the claim. |
| [The test passed against old output](../lessons/packages.md) | [Build a small page offline](build/README.md), then edit its input. | The new deadline is intentional. |
| [Old search results reappear](../lessons/replies.md) | [Replay three replies](replies.mjs) in reverse order. | The oldest reply is an error. |
| [A short page still scans the table](../lessons/query.md) | [Compare query plans](query.py) on 20,000 generated sessions. | Swap the order of the indexed columns. |
| [The old version fails after rollback](../lessons/migration.md) | [Switch readers during a database change](migration.py). | The new value contains half hours. |
| [The backup revives a canceled ticket](../lessons/restore.md) | [Restore a SQLite snapshot](restore.py) and inspect each hold. | Only a request receipt survives. |
| [A published image looks old](../lessons/stale-release.md) | Inspect the browser experiment below. | The new address returns a 404. |
| [The report recommends the wrong invoices](../lessons/studio.md) | [Review the billing candidate](../labs/studio/README.md) against the studio’s policy. | An earlier correct result is still visible after the feed goes stale. |
| [The revised label printer still prints a blank bin](review.md) | Apply the [assessment](../toolkit/review.md) to a fictional delivery. | The printer is disconnected for a rehearsal. |

## Reproduce the cover experiment

The [recorded observations](../lessons/stale-release.md) are enough to work through the case. To repeat the measurements, use a disposable directory with Node.js 22 or newer, a compatible Chromium browser and the [experiment script](cache.cjs). The script uses the Playwright library to control a temporary browser. It opens a temporary HTTP service on the local loopback interface and closes it after the checks.

We ran the script on Linux with Chromium 155.0.8059.84 and Playwright Core 1.66.1. The commands below install the library in the disposable directory and run the script. The install contacts the npm registry. The library does not install a browser.

```sh
npm install --no-save playwright-core@1.66.1
node cache.cjs
```

The default Chromium path is `/usr/bin/chromium`. If yours differs, set the `CHROME` environment variable to the executable path before running the script. If an agent runs the experiment, ask it to report the browser version and exact output.

The script uses ordinary browser requests, not a forced page refresh. It runs all reads in one browser context. It compares each response with the count of requests for the same path at the local service. A different browser policy can change the observations. Inspect any mismatch before drawing a conclusion.

| Trial | Expected body | Requests |
| --- | --- | ---: |
| Original address before the change | A | 1 |
| Same address after the change | A | 0 |
| Bypass the cache once | B | 1 |
| Original address again | A | 0 |
| New address | B | 1 |
| Missing address | Missing, status 404 | 1 |
| Original address after the service switches back to A, bypassing the cache | A | 1 |

To try a different policy, replace only the first `'no-store'` argument in the calls to `check` with `'reload'`. Predict which later observation will fail. The original expectation stays in place so you can see the mismatch. Start a new run with the original file to reset.

<details>
<summary>Compare the two request modes</summary>

The fourth read returns B with zero new requests in our Chromium trial. The reload request updated the stored response. The ordinary read reused it. The original script expected A, so it stops at that comparison. [MDN describes both modes](https://developer.mozilla.org/en-US/docs/Web/API/Request/cache).

</details>

This experiment isolates a browser cache. A production incident needs its own evidence about the page, network and deployment.
