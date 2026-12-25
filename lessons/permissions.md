---
id: permissions
---

# The draft is hidden. Who can read it?

[Course map](../CURRICULUM.md) · [Previous lesson](last-seat.md)

An organizer is preparing a surprise event. Only the organizer should see the draft. A teammate proposes adding every draft to the board’s data file, then hiding them unless the visitor signs in.

Open [the starter data](../labs/board/site/events.js). Did the area selector stop you reading events in a different area?

## Decide where the rule belongs

The browser needs a copy of the file to filter it. Anyone who receives the file can read its contents. The starter works because every row is public. Keep the private drafts out of that file.

A service that stores private drafts needs to answer two different questions.

- **Authentication** establishes who is making the request.
- **Authorization** determines whether that person can perform this action on this record.

Signing in as one organizer gives you an identity. It does not give you every organizer’s drafts.

## Review an agent’s evidence

Consider an imaginary practice system with two fake accounts. Grace owns the draft. Sam is another signed-in organizer. The rule is that only the owner may read or edit it.

| Check | Result |
| --- | --- |
| Grace opens her draft | The server returns the draft |
| Sam opens the list | The draft is absent |
| A signed-out visitor asks for the draft | The server refuses |
| Sam requests the individual draft in the practice test | The server returns the draft |

**Would you ship? Which result changes your answer?**

<details>
<summary>Write the release decision</summary>

Hold the release. The list correctly hides the draft, but the individual record still reaches Sam. Require a permission check on the server for each operation. Confirm that Sam receives no private fields and cannot edit the draft. Repeat the allowed case for Grace.

</details>

## Reduce what can go wrong

For the current board, the smallest safe change is to publish only approved listings. You can maintain drafts separately. A login system adds responsibilities you may have no reason to take on.

The same rule applies to secrets. An API key embedded in browser files travels to visitors. A private key needs a trusted place outside those public files. If a real secret was published, revoke or rotate it and investigate use. Deleting a line cannot recall copies.

**Keep a permission check.** Add a row for an editor who lost access this morning. What should happen on the next request? Make the expected result explicit. Use fictional data and a practice environment you control.

[OWASP authorization guidance](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)

[Next lesson · What are you willing to put online?](release.md)
