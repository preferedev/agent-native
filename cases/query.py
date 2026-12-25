"""Compare two query plans for the same page of results. Python 3.10+."""
from contextlib import closing
import sqlite3


def measure(db, label):
    sql = """
        SELECT id, starts FROM sessions
        WHERE area = ? AND starts >= ?
        ORDER BY starts, id LIMIT 20
    """
    args = ("West", 500)
    plan = db.execute("EXPLAIN QUERY PLAN " + sql, args).fetchall()
    print(label, [row[3] for row in plan])
    callbacks = 0

    def count():
        nonlocal callbacks
        callbacks += 1
        return 0

    db.set_progress_handler(count, 100)
    try:
        rows = db.execute(sql, args).fetchall()
    finally:
        db.set_progress_handler(None, 0)
    pages = db.execute("PRAGMA page_count").fetchone()[0]
    print("Rows", len(rows), "first", rows[0], "last", rows[-1])
    print("Progress callbacks", callbacks, "database pages", pages)
    return rows


def run(db):
    db.execute("CREATE TABLE sessions (id INTEGER PRIMARY KEY, area TEXT, starts INTEGER)")
    areas = ("East", "North", "South", "West")
    records = [(i, areas[i % 4], i // 10) for i in range(20000)]
    db.executemany("INSERT INTO sessions VALUES (?, ?, ?)", records)
    expected = [(i, t) for i, area, t in records if area == "West" and t >= 500][:20]
    before = measure(db, "Original")
    db.execute("CREATE INDEX by_area_time ON sessions(area, starts)")
    after = measure(db, "Indexed")
    if before != expected or after != expected:
        raise RuntimeError("The two plans must return the same expected page")


if __name__ == "__main__":
    print("SQLite", sqlite3.sqlite_version)
    with closing(sqlite3.connect(":memory:")) as connection:
        run(connection)
