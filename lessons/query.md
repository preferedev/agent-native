# Does showing twenty rows make the search cheap?

[Course map](../CURRICULUM.md) · [Previous lesson](schema.md)

A directory has 20,000 sessions. The app asks for only the next 20 in the West area. An agent says there’s no point optimizing a page with twenty results.

How much work did the database do to decide which twenty?

## Translate the query

The [experiment](../cases/query.py) represents start times with increasing integers. Several sessions start together. Each has a unique ID.

```sql
SELECT id, starts FROM sessions
WHERE area = 'West' AND starts >= 500
ORDER BY starts, id LIMIT 20
```

Read it from the middle. Keep the sessions that match the area and start no earlier than 500. Sort by start time, breaking ties by ID. Return the ID and time of the first twenty.

If the rows have no useful ordering, an engine might find a better candidate at the very end. A limit on returned rows need not limit the rows examined.

## Watch SQLite choose a plan

From the course root, run `python3 cases/query.py` with Python 3.10+ and SQLite. Each run creates a new database in memory. The script checks both answers against a list computed from the original records. It asks SQLite for its plan and requests a progress callback approximately every hundred virtual machine instructions.

| Observation with SQLite 3.54.0 | Original table | After indexing area and start time |
| --- | --- | --- |
| How it found rows | Scan sessions | Search the index |
| Additional sorting structure | Temporary B-tree | None reported |
| Progress callbacks | 925 | 2 |
| Pages in the database | 79 | 156 |
| First and last result IDs | 5003 and 5079 | 5003 and 5079 |

A *B-tree* keeps keys ordered so the database can navigate to a range. The new index groups sessions by area, then by start time. In this SQLite table an integer primary key is also the row ID, which breaks ties in the index. The engine can walk forward through the matching entries and stop early. The plan calls this a *covering index* because it contains the information this query needs.

The progress counts are approximate work indicators. They don't measure elapsed time, bytes sent to a phone or the effort of building the index. The page count includes the table and index. Each future schedule edit may require extra work to keep that index current.

## What would change the decision?

Reverse just the two columns in the `CREATE INDEX` line in a disposable copy. Keep the query unchanged. In our run the answers stayed identical, the callback count rose to seven and the plan mentioned a temporary structure for part of the ordering. Start times grouped together now contain several areas. Rerun the original file to reset.

If most people browse across all areas in time order, the second index deserves a trial on **that** query. If the entire directory is a small file on a phone, a database index might solve a problem you don't have. Ask for a measurement of the slow user action before recommending more infrastructure.

[SQLite query planning](https://www.sqlite.org/queryplanner.html) · [Reading query plans](https://www.sqlite.org/eqp.html) · [Progress callbacks](https://www.sqlite.org/c3ref/progress_handler.html)

[Next lesson · Can you get back to the working version?](checkpoint.md)
