"""An independent check of the fictional request reports. Uses only local files."""
from pathlib import Path

root = Path(__file__).parent


def read(name):
    ids = (root / "evidence" / name).read_text().splitlines()
    if len(ids) != len(set(ids)) or any(not item for item in ids):
        raise ValueError("Check duplicate or blank IDs in " + name)
    return set(ids)


def compare(closed):
    yesterday, today = read("monday.txt"), read("tuesday.txt")
    gone = yesterday - today
    new = today - yesterday
    unexplained = gone - closed
    print("Open", len(yesterday), "to", len(today))
    print("Left", sorted(gone), "entered", sorted(new))
    print("Unexplained departures", sorted(unexplained))
    print("Conflicting status", sorted(today & closed))
    return gone, new, unexplained, today & closed


if __name__ == "__main__":
    result = compare(read("completed.txt"))
    if result != ({"R02", "R07", "R12", "R15", "R21"}, {"R22", "R23"}, set(), set()):
        raise SystemExit("Original reports disagree with the expected change")
    result = compare(read("completed-v2.txt"))
    if result[2:] != ({"R12"}, {"R13"}):
        raise SystemExit("The corrected report should leave two questions open")
