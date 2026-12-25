![](../assets/lessons/ownership.png)

# A good release breaks on Friday

[Course map](../CURRICULUM.md) · [Previous lesson](signals.md)

The board worked yesterday. Today, visitors report that every filter combination returns no matches. Your agent wants to rebuild the search feature.

**Pick the first fact to check.** What would distinguish a bad deployment from a bad filter rule?

## Work a support report

Ask for the affected version, the visitor’s choices, and a way to reproduce the issue. Keep personal details out of the report. Compare the live page with the last working copy.

<details>
<summary>Read the incident notes</summary>

The last working copy shows all four events. The newly published page has no count at all, even before you change filters. The browser reports that the request for `events.js` returned HTTP 404. That status means the server could not find the requested file at that address.

The release folder contains `Events.js` with a capital E. The host treats these filenames as different. The first fix to test is restoring the expected filename. A rewrite of the filter would leave the request broken.

</details>

## Rehearse recovery

Use a disposable copy. Move the data file out of its folder and reload the page. Inspect the browser’s error report. Opening the app directly from disk can produce a local file error instead of an HTTP status. Put the file back, reload, and verify the initial count and your two-filter test.

For a live release with a serious failure, restoring the last good version can come first. A *rollback* returns users to a working version. On a shared Git branch, a revert can record a new commit that undoes a bad change. Confirm the live result after deployment. If a release changed stored data, undoing code alone might be unsafe.

## Learn from a real incident

On July 2, 2019, Cloudflare deployed a rule that consumed enough processor time to interrupt service globally. Its [incident report](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/) describes a deployment process that allowed the change everywhere at once and a recovery process that took too long.

Your board has a different failure. Which release habit transfers? Try the exact packaged files in a preview before directing people to the release. Run a check that would detect an empty page. Keep the previous version ready.

## Prove you can adapt

An organizer introduces optional donations. Someone requests a free listing for a workshop with zero mandatory cost and a suggested $20 donation.

1. Predict which events should appear. Explain whether your original promise still holds.
2. Direct a change in a copy. Keep optional and mandatory costs distinguishable. Show the donation without making it look required.
3. Try the existing cases again. Change the donation to a mandatory fee and show that the result changes.
4. Hand off the update or explain the unresolved risk. Demonstrate how you would undo it.

**Finish with evidence.** Keep the working product, one feature you rejected, a trace of one record, the failed and corrected cases, and the recovery steps. Someone else should be able to repeat a check without needing your agent’s conversation.

[Git revert](https://git-scm.com/docs/git-revert) · [Assess your release](../PROGRESS.md)

[Next lesson · Would you authorize Friday’s reminders?](studio.md)
