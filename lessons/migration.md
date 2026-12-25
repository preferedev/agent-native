# The old release no longer starts

[Course map](../CURRICULUM.md) · [Previous lesson](signals.md)

A developer renames the database field `closing` to `close_hour`. The new app displays 5 pm. An unrelated bug forces a rollback. The old release now reports “no such column.”

The code is exactly the version you trusted yesterday. Its surroundings have changed.

## Rehearse a migration

A *migration* changes the shape or contents of stored data. A deployment changes which program runs. During a rollout the two can move at different times. Some background jobs may continue using the old names long after the web page changes.

The [migration experiment](../cases/migration.py) runs an old and a new reader against SQLite. Use Python 3.10+ with SQLite 3.25+ and run `python3 cases/migration.py` from the course root. Each run uses two fresh in-memory databases.

In the first, the program renames the column. The new reader returns 17. The old reader fails. This is an efficient change if you can stop every old reader and writer at once and have a tested recovery procedure. The desk needs both versions to work during the rollout.

## Keep both readers alive

The second database starts at 17, meaning 5 pm. Instead of renaming, the migration adds a second column. Read this trace as two versions of the same application asking the same question.

| Operation | Old reader | New reader |
| --- | ---: | ---: |
| Add the column | 17 | Unknown |
| Copy the existing value into it | 17 | 17 |
| Old editor changes the deadline | 16 | 17 |
| Confirm the real deadline and update both fields | 16 | 16 |
| Next edit writes both fields together | 15 | 15 |

Copying existing records into a new representation is called a *backfill*. A backfill can be correct at noon and stale a moment later. The old editor has no idea the new column exists.

## Plan the order of changes

For a live transition, ask the agent to enumerate every writer, including imports, admin tools and scheduled jobs. Then decide when each reader is safe to switch.

1. Add the new field while everyone continues reading the old one.
2. Upgrade all writers to maintain both fields together. Verify old jobs have stopped. In this small database, one statement can update both.
3. Backfill existing values from the trusted field without overwriting newer changes. Compare the two representations during real updates.
4. Switch readers gradually. Keep checking disagreement. While rollback is an option, keep the old field current and rehearse the previous version.
5. Retire the old field only after older readers, writers and rollback plans no longer need it.

If two services store the values independently, one update can succeed while the other fails. The example's one-statement guarantee no longer applies. Ask how the system detects and repairs divergence.

## One last reversal

A new requirement allows 4:30 pm. The old field can represent whole hours only. Would keeping both columns be enough?

<details>
<summary>Test the meaning of the data</summary>

A rounded time can be wrong even when both programs still start. You could delay half-hour entries until all supported versions can represent them, or define a safe fallback the old client understands. Once new values exist that an old release cannot handle, document the point beyond which reverting the executable is unsafe.

</details>

[SQLite schema changes](https://www.sqlite.org/lang_altertable.html) · [Stripe’s account of online migrations](https://stripe.com/blog/online-migrations) · [Release checklist](../toolkit/release.md)

[Next lesson · A good release breaks on Friday](ownership.md)
