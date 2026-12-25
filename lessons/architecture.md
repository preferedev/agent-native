![](../assets/lessons/architecture.png)

# When does a file stop being enough?

[Course map](../CURRICULUM.md) · [Previous lesson](request.md)

The board gets mentioned in a newsletter with 50,000 readers. Your agent suggests a database, a separate search service, and a queue. Another developer says, “Keep the file.”

A user count alone won’t settle this. Compare three versions of the product.

## A public directory

One editor publishes 200 events each morning. Everyone sees the same records. There are no accounts or reservations. A change can wait until the next edition.

The editor can validate a file and publish it to a static host. The host sends identical files to many visitors. Each browser filters its own copy. There is no server process calculating the same filter on behalf of every visitor.

A rough estimate helps. At 500 bytes per listing, 200 listings occupy about 100 KB before compression. If 10,000 visitors each download the file once, that is about 1 GB of data. A host may cache it and compression may shrink it. Images and scripts add their own costs. The calculation gives you something to measure.

The first bottleneck might be the editor’s time. A faster publishing workflow could help more than a new database.

## Several editors, one shared catalog

Now organizers edit their own events. Two people open the same record. One changes the price. The other corrects the location and saves an older copy that puts the old price back.

The important change is simultaneous writing. It could happen with just two users. A server can check who owns the record and whether the version being edited is still current. A database can enforce rules across writers and keep the update durable.

One reasonable design uses a single application with a database. The application handles incoming requests, permissions, and the rules for publishing events. You can update and deploy it as one unit. People often call this a *monolith*. Its internal parts can still have clear responsibilities.

The public catalog can remain a file generated from approved records. That keeps public reads cheap. The cost is a delay between approval and publication, plus a publishing step that can fail. The team should decide how it will notice an old catalog.

## What belongs in the database?

Suppose an organizer runs the same workshop at two venues every week. There are several things here that change independently.

| Record | Identity | A fact it owns |
| --- | --- | --- |
| Organizer | organizer ID | Who controls publication |
| Workshop | workshop ID | The description shared by all sessions |
| Session | session ID | A particular venue, start time, and capacity |
| Booking | booking ID | A participant’s claim on a particular session |

If capacity lives on the workshop alone, selling out Friday might accidentally close Saturday. A stable session ID lets two listings have identical titles and different inventory. A *foreign key* can prevent a booking from pointing to a session that doesn’t exist.

Storing a venue address once avoids fixing the same spelling mistake on every session. But past receipts may need to preserve the address people saw at purchase. Deciding what should change together and what should remain historical is the most useful part of data modeling.

## What happens when the list grows?

A browser fetching 200,000 records at 500 bytes each would receive around 100 MB before compression. Sending the first page of matching results may now matter more than optimizing the filter itself.

On the server, a database might examine every session to find upcoming events in Park Slope. An *index* is an additional structure that helps it locate a subset. An index organized by area and start time could help this particular query. It also takes space and needs maintenance when rows change. Ask for the query, how often it runs, and a measurement before approving one.

Showing the first 20 results creates another decision. The ordering needs a stable tie-breaker, such as the session ID, when two workshops start at the same time. Otherwise a person paging through results might see duplicates or miss one.

## The architecture review

A new requirement is worth a concrete answer from the agent.

> Compare the simplest design that meets our current requirements with the next more complex one. For each, explain who can write, how quickly a change becomes visible, which failure loses data, and what we would have to operate. Name one observation that would make you switch.

For the original course board, a file is adequate. For reservations, the hard question is whether two people can make incompatible claims on the same seat. A queue might help with confirmation emails. It cannot decide who owns a seat unless the booking process also enforces that rule.

[PostgreSQL on constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) · [How indexes affect reads and writes](https://www.postgresql.org/docs/current/indexes-intro.html) · [Related reading on data systems](../references/README.md)

[Next lesson · Can you get back to the working version?](checkpoint.md)
