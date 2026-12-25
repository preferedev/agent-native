# The right neighborhood, the wrong events

[Course map](../CURRICULUM.md) · [Previous lesson](waiting.md)

A reader picks North, then South, then North again. The screen briefly shows the new North schedule. A moment later yesterday's North schedule replaces it. The agent says it checks the neighborhood on every response.

That check works for a switch from North to South. What does it miss on the way back?

## Decide what a reply means

Imagine a small API that promises a completed search as HTTP 200 with a JSON object containing an array of nonblank event names. An array is an ordered list. An empty list means the search found no events. This is a deliberately narrow *contract* for our example.

A browser can receive a response even when the server reports an error. With `fetch`, an HTTP 503 normally gives your program a response to inspect. A network failure can reject the operation before there is a response. Even a response with a successful status may contain a login page where the program expects JSON.

| Reply | What the product knows |
| --- | --- |
| 200 with `{"events":[]}` | The search completed and found no items. |
| 200 with `{"events":null}` | The reply parses, but the array is missing. |
| 200 with an HTML sign-in page | The body cannot be read as the promised JSON. |
| 503 with `{"events":[]}` | The service reports it is unavailable. The empty list is unreliable. |
| 202 with `{"events":[]}` | The server accepted a request. This contract requires a completed search. |

A fallback such as “use an empty list whenever anything fails” makes failures look like a quiet neighborhood. Keep the choice, explain what could not be checked and offer a retry. If older results are useful, label their age and the area they describe.

## Which request owns the screen?

The [reply experiment](../cases/replies.mjs) creates three searches in order, then delivers their responses in reverse. Each request gets its own number when it starts. The numbers are local to this results panel.

| Reply arrives | Show every reply | Check the area | Check the latest request number |
| --- | --- | --- | --- |
| Third, North | New reading | New reading | New reading |
| Second, South | South recital | New reading | New reading |
| First, North | Old reading | Old reading | New reading |

The area check rejects South. It accepts the older North response. The request number distinguishes the two visits. The program compares it **after** reading the body, just before changing the screen. Another selection could have occurred while it was reading.

Run `node cases/replies.mjs` from the course root with Node.js 22 or newer. It uses constructed responses and checks each expected result without a server, network or timer. Rerun to reset. It demonstrates a possible order, without estimating how often that order occurs.

## Change one fact

In a disposable copy, replace the body of the first request's late response with `{ events: null }`. Should the latest successful search disappear behind an error?

<details>
<summary>Check the failure path too</summary>

The old error belongs to an obsolete request. Only the latest request should be able to change the results, show an error or clear the loading indicator. The original checks for the first two strategies expect “Old reading” and will now fail. Inspect the output, then restore the original file.

A request number establishes which selection is current. A server can still answer the latest request with stale data. That calls for a separate question about [revisions](request.md) or [caching](stale-release.md).

</details>

[MDN on Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) · [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status) · [JSON object contracts](https://json-schema.org/understanding-json-schema/reference/object)

[Next lesson · Who gets the last seat?](last-seat.md)
