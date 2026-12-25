"""Run from the course root with Python 3.10+, Git, Node.js 22+ and npm 10+."""
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile


def run(*args, cwd=None, expected=0):
    result = subprocess.run(args, cwd=cwd, text=True, capture_output=True)
    if result.returncode != expected:
        raise SystemExit(f"{args} returned {result.returncode}\n{result.stdout}\n{result.stderr}")
    return result.stdout


def require(condition, message):
    if not condition:
        raise SystemExit(message)


def starters():
    run("node", "--test", "labs/calendar/export.test.mjs")
    preview = run("node", "labs/calendar/preview.mjs")
    require(re.findall(r"Calendar at venue: (\d+:\d+)", preview) == ["18:00", "19:00"],
            "Calendar should expose the July bug")
    studio = run("node", "--test", "--test-reporter=tap", "labs/studio/acceptance.mjs", expected=1)
    outcomes = re.findall(r"^(not ok|ok) \d+ - (.+)$", studio, re.M)
    failed = [name for result, name in outcomes if result == "not ok"]
    require(len(outcomes) == 6 and failed == [
        "Friday produces one candidate and three exceptions",
        "a bill due today becomes overdue tomorrow in the studio",
        "unknown amounts and unresolved transfers go to review",
        "a stale or unknown feed pauses everything",
    ] and studio.count("ERR_ASSERTION") == 4, "Unexpected studio results\n" + studio)
    print("Observed the intended calendar and studio failures.")


def build_trial():
    with tempfile.TemporaryDirectory() as folder:
        copy = Path(folder) / "build"
        shutil.copytree("cases/build", copy, ignore=shutil.ignore_patterns("node_modules", "dist"))
        npm = shutil.which("npm")
        require(npm, "Install npm to run the build example.")
        run(npm, "ci", "--offline", "--ignore-scripts", "--no-audit", "--no-fund", cwd=copy)
        run(npm, "run", "build", cwd=copy)
        run(npm, "test", cwd=copy)
        (copy / "hours.json").write_text('{"close": 16}')
        run(npm, "test", cwd=copy)
        run(npm, "run", "build", cwd=copy)
        require("before 4 pm" in (copy / "dist/index.html").read_text(), "Build did not update")
        run(npm, "test", cwd=copy, expected=1)
        print("Reproduced the stale build and caught the changed hour.")


if __name__ == "__main__":
    starters()
    build_trial()
    baseline = run(sys.executable, "cases/search/compare.py")
    require("4 5 out of 7" in baseline and "F F expected no source" in baseline,
            "Check the search baseline.")
    for case in ["cases/requests/verify.py", "cases/merge.py", "labs/equipment/claims.py", "cases/query.py",
                 "cases/migration.py", "cases/restore.py"]:
        print(run(sys.executable, case))
    print(run("node", "cases/replies.mjs"))
