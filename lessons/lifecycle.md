# Why does the desk still have my ID?

[Course map](../CURRICULUM.md) · [Previous lesson](permissions.md)

A camera desk checks photo ID before pickup. An agent proposes storing a photograph of every ID so staff can prove they performed the check.

What question will staff need to answer next week?

## Separate the event from the document

In this fictional desk policy, staff need to confirm that an authorized clerk checked the person collecting ticket T1. They have no requirement to keep the document. A record that the check occurred, its time and an authorized staff reference could answer the operational question. An ID photograph also collects a face, a date of birth and possibly an address.

Even the smaller record can be sensitive. A ticket identifier might link back to a person. Decide who can follow that link and why. If nobody needs a record after the handoff, consider whether the check can stay entirely at the counter.

## Trace the copies

Suppose a borrower asks for a pickup reminder. Their address now has a purpose. Before asking an agent to add a form field, follow one address through the system.

| Location | A useful decision for this desk |
| --- | --- |
| Form | Make the reminder optional. Explain who receives the address. |
| Booking record | Store contact details separately from the public catalog. Restrict access to reminder operations. |
| Delivery queue | Pass a ticket reference where possible. Check whether the reminder is still wanted when it runs. |
| Provider | Check delivery logs, access, retention and the process for removing records. |
| Support tools | Prefer a status and an attempt ID to a full request body. |
| Export or backup | Identify copies, expiration, and how a restored copy will honor later changes. |

The borrower cancels the reminder while it is queued. Removing the address from the screen changes none of the other copies. A worker that already holds a message may still send it. Find the last point at which delivery can be prevented. State clearly what happens to messages already accepted by the provider.

## Review a deletion claim

Your agent says “deleted” because a search no longer finds the borrower. Which observation would change your mind?

<details>
<summary>Try a restore with fictional data</summary>

Use a disposable environment with delivery disabled. Create a fictional reminder, take a snapshot, cancel the reminder and process the cancellation. Restore the older snapshot into an isolated copy. Check whether the reminder could become eligible again. Before resuming work, reconcile the newer cancellation with the restored state.

A record of deletions can itself reveal personal information. Restrict it, minimize what it holds and decide when it can expire. If your system cannot verify erasure from a provider or an offline backup, describe the known behavior and the unresolved copy.

</details>

A retention period is a decision about a real purpose, applicable obligations and risk. There is no universal number of days for this exercise. If an actual product handles identity documents, seek qualified review before collecting them. The equipment lab uses fictional kit codes and never asks for a photo.

[W3C privacy principles](https://www.w3.org/TR/privacy-principles/) · [Trace one field](../toolkit/data.md) · [Restore an earlier snapshot](restore.md)

[Next lesson · What are you willing to put online?](release.md)
