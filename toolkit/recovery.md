# Rehearse recovery

[Restore drill](../lessons/restore.md) · [Rollback exercise](../lessons/ownership.md)

Use a disposable environment and fictional records. Disable delivery, charges and other external effects. Verify the destination before changing anything.

## Define success

Record the current release, the previous working version, the last usable data recovery point, how much time or history you can afford to lose, and one user promise you will verify afterward. Agree on who can pause and reopen each operation.

## Run the drill

1. Save a known state. Make a later change and keep independent evidence of it. Include a cancellation if your product supports one.
2. Introduce a reversible failure in the practice copy. Start a timer. Record what detected it and which operations you would pause.
3. Recover code and records separately where necessary. Restore into a new location. Preserve the failed copy for investigation.
4. Compare identities, values and permissions with the expected state. Resolve gaps, duplicate effects, outdated permissions and previously deleted information before reconnecting services.
5. Repeat the original user action. Stop the timer. Confirm the later change survived or document its loss.

## Decide what can reopen

Record the actual recovery point, measured duration, operations safe to resume, unresolved records, owner and next check. A simulation verifies only the steps performed. If a required record or permission is uncertain, keep the affected operation paused.
