![](../assets/lessons/request.png)

# Where did the save go?

[Course map](../CURRICULUM.md) · [Previous lesson](follow-data.md)

An organizer edits the price of Sketch night from $30 to $20. The page says “Saved.” On her phone, the listing still shows $30. The agent proposes clearing everyone’s browser cache.

Before approving anything, it helps to know how many places can hold a price.

## The lifetime of a value

In the course starter, the browser reads a file and builds an in-memory list. A script can change a value in that list and redraw the screen. Reload the unmodified file and the original value returns. Nothing wrote the change back to the file.

The browser can also keep data on the device. That makes sense for an area preference. Saving the organizer’s price there would create an odd product. Her laptop could remember $20 forever while every visitor saw $30.

A shared price needs a shared source of truth. In this extended example, a server accepts edits and stores them in a database. Visitors request the published version. That introduces more places where a change can stop.

## Read a network record

A browser’s Network panel records requests made while you use a page. In this fictional trace, the editor submits a change, then the public page requests the event.

| Time | Request | Response |
| --- | --- | --- |
| 10:02:05 | PATCH /organizer/events/17 | 200 · price $20 · revision 42 · draft |
| 10:02:08 | GET /events/17 | 200 · price $30 · revision 41 · published |

**GET** asks for a representation of a resource. **PATCH** asks the server to change part of one. The path identifies which resource the operation addresses. The response contains a status code and can also include data. The HTTP status code `200` means the server reports success. The price field tells you what the event costs.

Both calls succeeded. They also refer to different revisions and different audiences. The organizer saved a draft. The public page correctly returned the published revision. Clearing the cache would give the public page another chance to read revision 41.

![The editor saves draft revision 42 at $20 while visitors see published revision 41 at $30.](../assets/figures/request.png)

A better product change might be to replace “Saved” with “Draft saved. Publish to update the public listing.” That depends on whether the draft step is intentional.

## How the diagnosis changes with the evidence

Suppose the editor reports a different trace tomorrow.

- **No request appeared.** Inspect the interaction first. Did the button fire? Did a validation rule block the form? Was the Network panel recording before the click?
- **The request returned 403.** The server refused it. Check the current account and permissions. Displaying a success message now is a separate bug.
- **The server returned 202.** It accepted work for later processing. Find out how completion is reported before saying the edit is live.
- **The public response shows a price of $20, but the screen says $30.** The change reached the browser. Look at local state, formatting, and which record the component displays.
- **The newly published version is correct at the server but an older response keeps arriving.** Now a cache is a reasonable hypothesis.

## Why caches get a vote

A cache keeps a reusable copy so a browser or intermediary can avoid asking the original service for every read. A policy allowing a public list to stay fresh for five minutes reduces work. It also allows a corrected price to take time to reach some visitors.

A useful review question is “How old can this answer be before a person makes a bad decision?” A description might tolerate several minutes. Availability of the last seat needs a check at the moment the booking is committed. A fresh-looking screen cannot guarantee availability.

For private records, who can reuse the copy matters as much as its age. Ask whether it can enter a shared cache at all. In HTTP, `no-cache` permits storage but requires validation before reuse. `no-store` instructs caches not to store the response. Similar names can conceal consequential differences.

## A request an agent can act on

> Trace one edit using fictional event 17. Report the value, revision, and publication state at submission, in the server response, on the public read, and on the screen. Identify the first point that contradicts the intended publishing rule. Leave cache settings alone until we have that evidence.

For a real investigation, redact credentials, cookies, and customer details before sharing a network log.

[MDN on HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview) · [MDN on caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching)

[Next lesson · When does a file stop being enough?](architecture.md)
