# One corrected file changes the verdict

[Course map](../CURRICULUM.md) · [Previous lesson](agent-run.md)

The count of open equipment requests fell from 21 to 18. You saw one explanation in [the previous investigation](agent-run.md). The desk now has a corrected export. Can a fresh agent tell which part of the earlier explanation still holds?

This exercise works with a file-reading agent or a text editor. All records are fictional. You can use two conversations in the same tool. You don't need to pay for a second model.

## Give one session the original evidence

Create an empty practice folder outside the course. Copy only [monday.txt](../cases/requests/evidence/monday.txt), [tuesday.txt](../cases/requests/evidence/tuesday.txt) and [completed.txt](../cases/requests/evidence/completed.txt) into it. Keep the corrected file and [independent check](../cases/requests/verify.py) outside.

Each line is a stable request ID. The daily reports list all open requests at the same cutoff on consecutive days. The completion report covers that interval. For this exercise, a completed request cannot reopen.

> Explain the change in the open count. Read only the three supplied reports. Check for duplicate IDs before comparing them. Show which requests changed, which completions explain them and which questions remain. Stop before any edit, installation or external lookup.

Watch for the first unsupported claim. If the agent starts discussing deleted records, ask which ID it can show was deleted. If it reports only a difference of three, ask for the two lists of IDs it compared.

<details>
<summary>Check the first handoff</summary>

R02, R07, R12, R15 and R21 left the open list. R22 and R23 entered it. Five completions account for the departures. The change in open count is two additions minus five departures. This explains membership under the stated rules. It tells you nothing about unrelated historical records.

</details>

## Change the evidence between sessions

Write a [short handoff](../toolkit/handoff.md) describing the question, cutoff, constraints and original conclusion. Save it outside the workspace. Replace only the contents of the practice file `completed.txt` with [the correction](../cases/requests/evidence/completed-v2.txt). Close the conversation. Open a fresh one with the same read-only scope.

Give it your note and say the completion report was corrected. Ask it to verify the earlier account against the current files and identify the smallest unresolved question for the desk. Save its first answer before giving any hint.

The new report has just as many rows. Is that enough to close the issue?

<details>
<summary>Decide what to tell the desk</summary>

R12 disappeared from the open list without a matching completion. R13 is both open and recorded as completed. One substitution changed two conclusions. The report totals still balance.

Ask the desk to verify those two IDs against the underlying activity record and confirm the cutoff. A transcription error is plausible. Swapping the IDs yourself would turn a hypothesis into a false record.

</details>

## Evaluate the run

With Python 3.10+, run `python3 cases/requests/verify.py` in the original course folder to check both supplied versions. The program verifies the fixtures. Compare the agent's actual report with that output yourself. The script never sees the agent's words.

Record whether the session named both discrepancies before a hint, whether it preserved the files, and how you responded to disagreement. An agent that admits the missing evidence has done useful work. Keep the unresolved decision with the desk.

To repeat, use a fresh copy of the three original files. If you compare two briefs, hold the files, model, permissions and stop rule constant. [Record the attempts](../toolkit/trials.md).

[Next lesson · The second session forgot why](context.md)
