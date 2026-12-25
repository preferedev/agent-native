![](../assets/lessons/waiting.png)

# Eight seconds for three answers

[Course map](../CURRICULUM.md) · [Previous lesson](verification.md)

The starter has four events in a file. It works offline. Imagine a later version needs live listings and venue access information. Your agent wants a bigger server because the board takes eight seconds to show a parking note.

## Waiting and working

A browser can ask a server for information and continue doing other work while it waits. That’s what *asynchronous* means here. A visitor can still type in a search field while the results are on their way.

Whether two requests can make progress at the same time depends on what each one needs. Consider this fictional timing log.

| Request | Takes | Needs |
| --- | --- | --- |
| Events for the area | 3 seconds | Area |
| Wheelchair access by venue | 4 seconds | Area |
| Parking note for the first event | 1 second | Venue ID from the events response |

## Three ways to spend the same eight seconds of work

![Serial requests take eight seconds. When Events and Access start together and Parking waits just for Events, all three finish in four seconds.](../assets/figures/waiting.png)

**Eight seconds.** The browser asks for events, waits for the response, asks for access information, waits again, and then asks for parking. Each individual call can be asynchronous while the whole sequence still makes the visitor wait.

**Five seconds.** Both area requests start together. The browser waits for both responses before requesting parking. Four seconds pass, then parking takes one more.

**Four seconds.** The events arrive after three seconds. The browser now has the venue ID, so it starts the parking request immediately. Parking and access information both finish at the four-second mark.

The services did the same work in all three versions. Only the waiting changed. These estimates assume no added delay or competition for capacity.

## What to tell an agent

“Make it async” leaves an important choice open. A more useful request is “Show the event titles as soon as they arrive. Start the parking lookup once you know the venue. Let the access information finish separately.”

That choice affects more than speed. If the access service goes down, the event names can still appear. The app should say access is unconfirmed. A visitor who needs guaranteed step-free access should never have to guess whether an empty field means “no” or “still loading.”

One more consequence of overlapping work is that results can arrive out of order. If a visitor switches from Williamsburg to Park Slope, an older Williamsburg response could arrive last. The app needs to remember which area the visitor chose most recently.

[MDN on overlapping work and failures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all) · [MDN on checking responses](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)

[Next lesson · Who gets the last seat?](last-seat.md)
