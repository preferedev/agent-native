"""Exercise two requests against a disposable SQLite file. No network or packages."""
from concurrent.futures import ThreadPoolExecutor
from contextlib import closing
from pathlib import Path
import sqlite3
import tempfile
from threading import Barrier


def trial(database, conditional):
    with closing(sqlite3.connect(database)) as db:
        db.executescript("""
            CREATE TABLE kits(id TEXT PRIMARY KEY, holder TEXT);
            INSERT INTO kits VALUES ('C12', NULL);
        """)

    both_saw_free = Barrier(2, timeout=10)

    def claim(person):
        with closing(sqlite3.connect(database, timeout=10)) as connection:
            # Close the read before the barrier. Both requests now hold the same old fact.
            snapshot = connection.execute(
                "SELECT holder FROM kits WHERE id = 'C12'"
            ).fetchall()
            if snapshot != [(None,)]:
                raise RuntimeError("Expected an available kit before either write")
            both_saw_free.wait()
            sql = "UPDATE kits SET holder = ? WHERE id = 'C12'"
            if conditional:
                sql += " AND holder IS NULL"
            with connection:
                changed = connection.execute(sql, (person,)).rowcount
            # The transaction has committed by the time we confirm the request.
            return person, changed == 1

    with ThreadPoolExecutor(max_workers=2) as pool:
        replies = dict(pool.map(claim, ["A", "B"]))
    with closing(sqlite3.connect(database)) as db:
        holder = db.execute("SELECT holder FROM kits WHERE id = 'C12'").fetchone()[0]
    return {name for name, confirmed in replies.items() if confirmed}, holder


def main():
    print("SQLite", sqlite3.sqlite_version)
    with tempfile.TemporaryDirectory() as folder:
        for conditional in [False, True]:
            confirmed, holder = trial(Path(folder) / f"{conditional}.db", conditional)
            print("Conditional" if conditional else "Unconditional",
                  "confirmed", sorted(confirmed), "stored holder", holder)
            expected = {holder} if conditional else {"A", "B"}
            if confirmed != expected or holder not in {"A", "B"}:
                raise RuntimeError("Observed a different outcome. Inspect the replies and holder.")


if __name__ == "__main__":
    main()
