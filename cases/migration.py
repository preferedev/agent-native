"""Exercise an old and a new reader against a disposable SQLite database."""
from contextlib import closing
import sqlite3


def desk():
    db = sqlite3.connect(":memory:")
    db.executescript("""
        CREATE TABLE hours (id INTEGER PRIMARY KEY, closing INTEGER NOT NULL);
        INSERT INTO hours VALUES (1, 17);
    """)
    return db


def old(db):
    return db.execute("SELECT closing FROM hours WHERE id=1").fetchone()[0]


def new(db):
    return db.execute("SELECT close_hour FROM hours WHERE id=1").fetchone()[0]


def check(db, label, expected):
    values = old(db), new(db)
    print(label, "old / new", values)
    if values != expected:
        raise RuntimeError(f"Expected {expected}")


def write_both(db, hour):
    with db:
        db.execute("UPDATE hours SET closing=?, close_hour=? WHERE id=1", (hour, hour))


with closing(desk()) as db:
    db.execute("ALTER TABLE hours RENAME COLUMN closing TO close_hour")
    print("After rename, new reader", new(db))
    try:
        old(db)
    except sqlite3.OperationalError as error:
        if "no such column: closing" not in str(error):
            raise
        print("Old reader failed as expected", error)
    else:
        raise RuntimeError("Expected old query to fail")

with closing(desk()) as db:
    db.execute("ALTER TABLE hours ADD COLUMN close_hour INTEGER")
    check(db, "After addition", (17, None))
    with db:
        db.execute("UPDATE hours SET close_hour=closing WHERE close_hour IS NULL")
    check(db, "After backfill", (17, 17))
    with db:
        db.execute("UPDATE hours SET closing=16 WHERE id=1")
    check(db, "After old writer", (16, 17))
    # The desk independently confirmed 16. Retire the old writer before reconciling.
    write_both(db, 16)
    check(db, "After reconciliation", (16, 16))
    write_both(db, 15)
    check(db, "Next update", (15, 15))
