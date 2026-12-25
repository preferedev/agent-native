"""Replay two authored changes in a temporary Git repository. Python 3.10+, Git 2.28+."""
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import textwrap


def experiment(root):
    # Keep the exercise separate even when launched from another Git operation.
    env = {k: v for k, v in os.environ.items() if not k.startswith("GIT_")}
    env.update(GIT_CONFIG_NOSYSTEM="1", GIT_CONFIG_GLOBAL=os.devnull,
               GIT_AUTHOR_NAME="Lab", GIT_AUTHOR_EMAIL="lab@example.invalid",
               GIT_COMMITTER_NAME="Lab", GIT_COMMITTER_EMAIL="lab@example.invalid")

    def git(*args):
        return subprocess.run(["git", *args], cwd=root, env=env, check=True,
                              text=True, capture_output=True).stdout.strip()

    def save(filename, body, message):
        (root / filename).write_text(textwrap.dedent(body).lstrip(), encoding="utf-8")
        git("add", filename)
        git("commit", "-m", message)

    def check(label, condition, expect_pass=True):
        result = subprocess.run(
            [sys.executable, "-B", "-E", "-s", "-c",
             "from stock import status\nfrom display import action\nprint(" + condition + ")"],
            cwd=root, text=True, capture_output=True, check=True, env=env,
        ).stdout.strip()
        if result != str(expect_pass):
            raise RuntimeError(f"{label} produced {result}, expected {expect_pass}")
        print(label, "PASS" if expect_pass else "FAIL (expected)")

    def original_cases():
        check("Available kit", 'action(status(1)) == "Reserve"')
        check("Loaned kit", 'action(status(0)) == "Join waitlist"')

    git("init", "--initial-branch=main")
    save("stock.py", """
        def status(count):
            return "available" if count else "out"
    """, "Report kit availability")
    save("display.py", """
        def action(state):
            return "Ask the desk"
    """, "Direct visitors to the desk")

    git("switch", "-c", "repairs")
    save("stock.py", """
        def status(count, in_repair=False):
            if in_repair:
                return "repair"
            return "available" if count else "out"
    """, "Distinguish kits under repair")
    check("Repairs branch", 'status(1, in_repair=True) == "repair"')

    git("switch", "-c", "actions", "main")
    save("display.py", """
        def action(state):
            return "Join waitlist" if state == "out" else "Reserve"
    """, "Offer a reservation or waitlist")
    original_cases()
    git("merge", "--no-edit", "repairs")
    if len(git("rev-list", "--parents", "-n", "1", "HEAD").split()) != 3:
        raise RuntimeError("Expected a merge commit")
    print("Git merged both changes.")
    check("Merged stock rule", 'status(1, in_repair=True) == "repair"')
    original_cases()
    repair = 'action(status(1, in_repair=True)) == "Ask the desk"'
    check("Merged repair case", repair, expect_pass=False)
    check("Unexpected reservation", 'action(status(1, in_repair=True)) == "Reserve"')

    save("display.py", """
        def action(state):
            if state == "available":
                return "Reserve"
            if state == "out":
                return "Join waitlist"
            return "Ask the desk"
    """, "Offer reservations only for available kits")
    print("After the repair")
    original_cases()
    check("Kit under repair", repair)
    check("Unfamiliar status", 'action("inspection") == "Ask the desk"')


if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as directory:
        experiment(Path(directory))
