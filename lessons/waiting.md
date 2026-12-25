---
id: waiting
---

# Eight seconds for three answers

[Course map](../CURRICULUM.md) · [Previous lesson](delegate.md)

The starter has four events in a file. It works offline. Imagine a later version needs live listings and venue access information. Your agent wants a bigger server because the board takes eight seconds to show a parking note.

First, inspect this fictional timing log. Assume no other delays.

| Request | Takes | Needs |
| --- | --- | --- |
| Events for the area | 3 seconds | Area |
| Wheelchair access by venue | 4 seconds | Area |
| Parking note for the first event | 1 second | Venue ID from the events response |

The agent waits for each request to finish before starting the next. **Which requests could start together? How soon could all three results be available?**

<details>
<summary>Work it out</summary>

Start the first two requests together. After three seconds, the events response supplies the venue ID. Start the parking request then. Both outstanding requests finish at four seconds. If the app waits for both area responses before starting parking, the total rises to five seconds.

The four-second result is a best case under these assumptions. Actual services can queue work or limit requests. Measure the result.

</details>

## What asynchronous work means

A browser can start a request and keep doing useful work while it waits. That is asynchronous behavior. It makes overlap possible. If the agent starts each request only after the previous one finishes, the waits still add up.

Ask for the first useful result as well as the total time. A visitor could read event titles after three seconds. The board must make clear which details are still loading.

## Break one service

The accessibility request fails. A proposal says, “Show the other results and mark every venue as inaccessible.”

What did you actually learn from the failure?

<details>
<summary>Handle missing evidence</summary>

The service could not confirm access. Show that status and offer a retry. Do not guess that a venue is accessible or inaccessible. If a visitor asked for confirmed step-free access, keep unconfirmed venues out of that filtered result.

A browser can receive an HTTP error response even if the network request itself completes. Ask the agent to check the response status. If unrelated results should survive one failure, test that behavior.

</details>

**Try a different failure.** A visitor selects Williamsburg and then Park Slope. The Williamsburg response arrives last. Ask your agent how it will keep the older response from replacing the current choice. A convincing test deliberately delays Williamsburg and checks that Park Slope stays on screen.

Keep the file-based version until you have a reason to add these services.

[MDN on overlapping work and failures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all) · [MDN on checking responses](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)

[Next lesson · Who gets the last seat?](last-seat.md)
