"""Compare a valid snapshot with the decisions made after it. Python 3.10+."""
from contextlib import closing
import sqlite3


def database():
    db = sqlite3.connect(":memory:")
    db.execute("PRAGMA foreign_keys = ON")
    if db.execute("PRAGMA foreign_keys").fetchone() != (1,):
        raise RuntimeError("This example needs SQLite foreign key enforcement")
    return db


def rows(db):
    return db.execute("""
        SELECT kit, ticket FROM holds ORDER BY kit
    """).fetchall()


def verify(label, db, expected):
    actual = rows(db)
    print(label, actual)
    if actual != expected:
        raise RuntimeError("Unexpected holds")
    if db.execute("PRAGMA integrity_check").fetchall() != [("ok",)]:
        raise RuntimeError("Database integrity check failed")
    if db.execute("PRAGMA foreign_key_check").fetchall():
        raise RuntimeError("A hold refers to a missing kit")


def run(live, backup, restored):
    live.executescript("""
        CREATE TABLE kits (id TEXT NOT NULL PRIMARY KEY);
        CREATE TABLE holds (
            kit TEXT NOT NULL PRIMARY KEY REFERENCES kits(id),
            ticket TEXT NOT NULL UNIQUE
        );
        INSERT INTO kits VALUES ('C12'), ('C25');
        INSERT INTO holds VALUES ('C12', 'T1');
    """)
    for entry in [("C18", "T2"), ("C12", "T2"), ("C25", "T1")]:
        try:
            with live:
                live.execute("INSERT INTO holds VALUES (?, ?)", entry)
        except sqlite3.IntegrityError as error:
            print("Rejected", entry, error)
        else:
            raise RuntimeError(f"Unexpectedly accepted {entry}")

    verify("10:00 snapshot", live, [("C12", "T1")])
    live.backup(backup)
    with live:
        live.execute("DELETE FROM holds WHERE ticket = 'T1'")
        live.execute("INSERT INTO holds VALUES ('C25', 'T2')")
    verify("10:10 confirmed", live, [("C25", "T2")])

    with live:
        live.execute("DELETE FROM holds")
    verify("10:15 accidental deletion", live, [])
    backup.backup(restored)
    verify("After restore", restored, [("C12", "T1")])

    # Independent fictional cancellation and pickup receipts, in issue order.
    with restored:
        removed = restored.execute("DELETE FROM holds WHERE ticket = 'T1'").rowcount
        if removed != 1:
            raise RuntimeError("Reconcile the cancellation manually")
        restored.execute("INSERT INTO holds VALUES ('C25', 'T2')")
    verify("After reconciliation", restored, [("C25", "T2")])


if __name__ == "__main__":
    print("SQLite", sqlite3.sqlite_version)
    with closing(database()) as live, closing(database()) as backup, closing(database()) as restored:
        run(live, backup, restored)
