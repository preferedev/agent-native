"""Check the tracked Markdown route without reading private learner notes."""

from pathlib import Path
import re
import subprocess

root = Path(__file__).resolve().parents[1]
files = subprocess.check_output(
    ["git", "ls-files", "-z"], cwd=root, text=True
).strip("\0").split("\0")
tracked = {root / name for name in files}
docs = {p: p.read_text(encoding="utf-8") for p in tracked if p.suffix == ".md"}
errors = []


def check(condition, message):
    if not condition:
        errors.append(message)


def lesson_links(page, pattern):
    return re.findall(pattern + r"\]\(lessons/([a-z0-9-]+)\.md\)", docs[root / page], re.M)


route = lesson_links("CURRICULUM.md", r"^\| \[.+?")
notes = lesson_links("PROGRESS.md", r"^- \[ \] \[.+?")
lessons = {p.stem for p in docs if p.parent == root / "lessons"}
check(bool(route) and len(route) == len(lessons) and set(route) == lessons,
      "The map must include each lesson exactly once.")
check(route == notes, "Notebook and map have different lesson orders.")

home = docs[root / "README.md"]
check(f">{len(route)} lessons</a>" in home, "Update the lesson count on the cover.")
parts = re.findall(r"^## (\d+ · .+)$", docs[root / "CURRICULUM.md"], re.M)
cover_parts = re.findall(r"^\| \[(\d+ · [^]]+)\]\(lessons/([\w-]+)\.md\)", home, re.M)
sections = re.split(r"^## \d+ · .+$", docs[root / "CURRICULUM.md"], flags=re.M)[1:]
for part, section in zip(parts, sections):
    first = re.search(r"^\| \[.+?\]\(lessons/([\w-]+)\.md\)", section, re.M)
    check(first and (part, first[1]) in cover_parts, f"{part}: link to the first lesson on the cover.")
check([label for label, _ in cover_parts] == parts, "Cover and map have different parts.")
for i, slug in enumerate(route):
    text = docs.get(root / "lessons" / (slug + ".md"), "")
    check(text.startswith("# "), f"{slug}: start with the lesson title")
    title = text.split("\n", 1)[0].removeprefix("# ")
    link = f"[{title}](lessons/{slug}.md)"
    check("| " + link + " |" in docs[root / "CURRICULUM.md"], f"{slug}: check the map title")
    check("- [ ] " + link in docs[root / "PROGRESS.md"], f"{slug}: check the notebook title")
    if i:
        prior = docs.get(root / "lessons" / (route[i-1] + ".md"), "")
        check(f"[Next lesson · {title}]({slug}.md)" in prior, f"{slug}: check the next link title")
    previous = re.findall(r"\[Previous lesson\]\((.+?)\.md\)", text)
    following = re.findall(r"\[Next lesson · .+?\]\((.+?)\.md\)", text)
    check(previous == route[max(0, i-1):i], f"{slug}: check the previous lesson")
    check(following == route[i+1:i+2], f"{slug}: check the next lesson")

links = 0
outgoing = {path: set() for path in docs}
for path, text in docs.items():
    name = path.relative_to(root)
    check(len(re.findall(r"^(?:# |<h1\b)", text, re.M)) == 1, f"{name}: expected one title")
    check(text.count("<details>") == text.count("</details>") == text.count("<summary>"),
          f"{name}: check the answer sections")
    targets = re.findall(r"\]\(([^)]+)\)", text)
    targets.extend(re.findall(r'<(?:a|img|source)\b[^>]*?\b(?:href|src|srcset)="([^"]+)"', text))
    for link in targets:
        if link.startswith(("https://", "http://", "#")):
            continue
        target = (path.parent / link.split("#")[0]).resolve()
        check(target in tracked or any(target in p.parents for p in tracked),
              f"{name}: missing link target {link}")
        if target in docs:
            outgoing[path].add(target)
        elif target / "README.md" in docs:
            outgoing[path].add(target / "README.md")
        links += 1

pending = [root / "README.md"]
reached = set()
while pending:
    page = pending.pop()
    if page not in reached:
        reached.add(page)
        pending.extend(outgoing[page])
for page in sorted(docs.keys() - reached):
    errors.append(f"{page.relative_to(root)}: no route from README.md")

if errors:
    raise SystemExit("\n".join(errors))
print(f"Checked {len(route)} lessons, {len(docs)} Markdown files, and {links} local links.")
