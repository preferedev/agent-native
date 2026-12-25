# The backup worked. Can the desk reopen?

[Course map](../CURRICULUM.md) · [Previous lesson](ownership.md)

The desk has restored its database after an accidental deletion. The file opens. Every record points to a valid kit. Only one reservation exists, exactly the number the clerk remembers.

Before you let anyone pick up equipment, ask which reservation.

## Reconstruct the morning

This is a fictional timeline. The [experiment](../cases/restore.py) uses real SQLite databases in memory. Run `python3 cases/restore.py` from the course root with Python 3.10+ and SQLite. The first three rejections test [the schema](schema.md). Then the program uses the SQLite backup API to capture and restore a snapshot.

| Time | What happened | Active holds |
| --- | --- | --- |
| 10:00 | Backup completed | C12 for T1 |
| 10:10 | T1 canceled and T2 received a confirmation | C25 for T2 |
| 10:15 | A mistaken operation removed every active hold | None |
| After restore | The 10:00 snapshot was copied to an isolated database | C12 for T1 |

The restored database passes both a structural integrity check and a foreign key check. It has revived a cancellation and forgotten a commitment. Even comparing counts with the desk’s last observation would have passed.

## Reconcile before accepting new work

The program has two independent pieces of fictional evidence for the missing interval, a cancellation for T1 and a confirmation for T2. It applies them in order, checks that the cancellation matched exactly one row and verifies the final set of holds. The simulation never sends a message or overwrites a live database. Rerun it to start over.

Imagine the only surviving evidence is a T2 email saying “Request received.” Would you restore the T2 hold on that evidence?

<details>
<summary>Choose what to reopen</summary>

A request receipt might precede a decision. Assigning C25 could now conflict with another confirmation. Hold the affected inventory, reconcile with authoritative records and involve the desk owner if the gap remains. An informational page could reopen sooner if it makes no availability promises.

A replay can also trigger external effects twice. Disable real delivery and charging during recovery. Check what the providers already did before resuming those operations.

</details>

## Two promises to make in advance

A *recovery point objective* describes how much recent history you can afford to lose. A *recovery time objective* describes how long you can tolerate the disruption. A desk that promises to preserve every confirmed loan needs a way to recover changes between snapshots. A read-only directory might be able to republish yesterday's file with a visible date.

A schedule is a plan. Measure the age of the last usable recovery point and time a restore through the first verified user action. This tiny in-memory experiment measures neither production target.

## A real incident

In its [January 2017 postmortem](https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/), GitLab describes discovering that expected database backups were absent. The backup job failed and its alert emails did not reach the team. Engineers recovered from an earlier snapshot, losing some recent changes.

Ask an agent for the result of the last **restore**, including the example checked afterward. The answer “backup job scheduled” leaves the hardest part open.

[SQLite backup API](https://www.sqlite.org/backup.html) · [Integrity checks](https://www.sqlite.org/pragma.html) · [Google SRE on data integrity](https://sre.google/sre-book/data-integrity/) · [Recovery sheet](../toolkit/recovery.md)

[Next lesson · Would you authorize Friday’s reminders?](studio.md)
