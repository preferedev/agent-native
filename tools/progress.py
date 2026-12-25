"""Local lesson bookmarks. Run inside a downloaded copy with Python 3.10+."""
import argparse
import os
from pathlib import Path
import re
import tempfile

root = Path(__file__).resolve().parents[1]
template = root / "PROGRESS.md"
personal = root / "my-progress.md"
row = re.compile(r"^- \[([ xX])\] \[(.+?)\]\(lessons/([\w-]+)\.md\)", re.M)


def markers(text):
    entries = {}
    for match in row.finditer(text):
        slug = match[3]
        if slug in entries:
            raise SystemExit(f"Two entries for {slug}. Check your notebook first.")
        entries[slug] = match
    if not entries:
        raise SystemExit("No lesson checkboxes found. Check your notebook first.")
    return entries


def save(original, modified):
    if original is None:
        with personal.open("x", encoding="utf-8") as output:
            output.write(modified)
        return
    with tempfile.NamedTemporaryFile(dir=root, prefix=".bookmark-", delete=False,
                                     mode="w", encoding="utf-8") as output:
        temporary = Path(output.name)
        output.write(modified)
    try:
        if personal.read_text(encoding="utf-8") != original:
            raise SystemExit("Notebook changed. Close your editor and try again.")
        os.replace(temporary, personal)
    finally:
        temporary.unlink(missing_ok=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", nargs="?", choices=["done", "reopen"])
    parser.add_argument("lesson", nargs="?", help="filename without .md")
    args = parser.parse_args()
    if bool(args.action) != bool(args.lesson):
        parser.error("Supply both action and lesson, or neither.")
    if personal.is_symlink():
        raise SystemExit("Use an ordinary file for my-progress.md.")
    course = template.read_text(encoding="utf-8")
    lessons = markers(course)
    original = personal.read_text(encoding="utf-8") if personal.exists() else None
    text = course if original is None else original
    saved = markers(text)
    if args.lesson:
        if args.lesson not in lessons:
            parser.error("Unknown lesson. Use a filename from lessons/ without .md.")
        if args.lesson not in saved:
            raise SystemExit("Copy the missing lesson row from PROGRESS.md into my-progress.md first.")
        index = saved[args.lesson].start(1)
        mark = "x" if args.action == "done" else " "
        text = text[:index] + mark + text[index + 1:]
        if text != original:
            save(original, text)
        saved = markers(text)
    if lessons.keys() - saved.keys():
        print("Rows to copy from PROGRESS.md:", ", ".join(sorted(lessons.keys() - saved.keys())))
    remaining = [s for s in lessons if s not in saved or saved[s][1] == " "]
    print(f"{len(lessons) - len(remaining)} of {len(lessons)} lessons marked.")
    if remaining:
        slug = remaining[0]
        print(f"First unmarked: {lessons[slug][2]} (lessons/{slug}.md)")
    else:
        print("Review your independent project with toolkit/review.md.")


if __name__ == "__main__":
    main()
