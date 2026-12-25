"""Count the literal strings in a constructed three-call agent session."""
import json
from pathlib import Path

import tiktoken

encoding = tiktoken.get_encoding("o200k_base")


def count(text):
    return len(encoding.encode(text))


for sample in ["Camera returns after closing", "E-410", "G-2026-12-25-CAM_09_v2"]:
    print(sample, count(sample), [encoding.decode([i]) for i in encoding.encode(sample)])

policies = json.loads((Path(__file__).parents[1] / "search" / "policies.json").read_text())
question = "Can I keep my gear longer?"
task = "Use the current camera desk rules. Cite the source. Stop if the evidence is missing."
followup = "What changes if the due date has already passed?"
check = "Check your answer against the rule, then prepare a short handoff."
for label, include in [
    ("All records", lambda p: True),
    ("Current camera records", lambda p: p["current"] and p["desk"] == "camera"),
    ("Selected passage", lambda p: p["id"] == "D"),
    ("ID only", lambda p: False),
]:
    text = "\n".join(json.dumps(p, separators=(",", ":")) for p in policies if include(p)) or "D"
    turns = [task, question, text]
    costs = [count("\n".join(turns))]
    turns.extend(["D requires approval before the due date.", followup])
    costs.append(count("\n".join(turns)))
    turns.extend(["The policy gives no late procedure.", check])
    costs.append(count("\n".join(turns)))
    print(label, costs, "sum", sum(costs))
