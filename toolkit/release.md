# Decide what to release

[Handoff or public link](../lessons/release.md) · [Inspect a preview](../lessons/preview.md) · [Recovery rehearsal](recovery.md)

Copy the useful lines into your own release note.

```text
Audience and intended outcome
Reviewed source revision and exact build or folder
Destination, access controls and data source
Files, dependencies and configuration changes
Allowed actions and actions deliberately disabled
Independent check of an ordinary and a failing case
Open issues and who is affected
Version and data format safe to return to
Signal for pausing, owner and recovery steps
Decision and evidence
```

## Before delivery

Compare the tested revision with the build log and intended destination. Check the contents of the actual delivery folder, including hidden files. Keep credentials, private history, internal notes and sensitive fixtures out. Check whether deployed clients and background workers can still read and update the same records.

If the release adds a paid operation or changes access, demonstrate the limit and denial path with fictional data. Decide what a timeout means. Pause any action whose effects you cannot verify safely.

## After delivery

Ask a recipient to open the delivered version independently. Confirm one meaningful result, including the revision or a distinguishing detail. Check the failure signal and test a recovery in a disposable copy. Record what remains unknown.

A private handoff, a limited preview and a public deployment have different audiences. Name exactly which one you verified.
