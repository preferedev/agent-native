# Would you release the label printer?

[Independent review sheet](../toolkit/review.md) · [Case library](README.md) · [Final project](../lessons/own-brief.md)

Act as the reviewer before asking anyone to review you. This fictional case is separate from the project you will build. All the observations below are constructed for the exercise.

A food pantry needs to print shelf labels. The volunteer copies a product name, a bin number and a date from a spreadsheet. They used to copy the wrong bin when two products shared a name. The builder watched that happen and chose a single-record print preview over a request for bulk printing.

The builder wants approval to put the page online and says the independent assessment is complete. Make those two decisions separately.

## Inspect the evidence

- **Version.** The builder delivered a ZIP labeled 1.2 to a volunteer. It opens offline. You can inspect the files. There is no public deployment.
- **Implementation.** The page reads the selected row ID and finds that record in a local list. An example with two products named Rice selects ID 48 and prints bin B. The builder can show the line where the program uses the ID. There are no third-party packages.
- **Agent run.** The builder allowed edits only in a practice copy. The agent said a duplicate name caused the original error. The builder reproduced the issue, found a name lookup and had the agent change it to use an ID. A test with identical names in bins A and B failed before the edit and passed afterward.
- **Design.** The volunteer confused a scheduled delivery date with the date to print. The builder changed “Date” to “Shelf label date.” The volunteer printed the intended date without help on a new example. The keyboard path worked.
- **Storage.** In the ZIP, the browser receives all rows, including a hidden staff note with a fictional phone number. A real export would include actual contact details. The builder says visitors cannot see the notes column.
- **Change.** Your new request is to handle a row without a bin. The builder starts a new conversation from a handoff. The revised version 1.3 blocks printing when the field is empty. Typing three spaces allows printing a blank bin. The earlier duplicate-name check still passes.
- **Recovery.** The builder demonstrates restoring 1.2 from a saved copy. The duplicate-name case works again. Version 1.2 allows an empty bin. You have not seen a recipient open 1.3.

Which decisions can you make right now? Which evidence would change them? Compare your answer with the eight rows in the review sheet before opening the example.

<details>
<summary>Compare a reviewer’s assessment</summary>

**Release decision.** Hold public use with real data. The page delivers every row. Hiding a column cannot protect the staff notes. Remove private fields before the export leaves the trusted workspace and inspect the delivered files. Hold the revised printing workflow as well. A label that looks complete with an empty bin is precisely the sort of error the change should prevent.

**Learning decision.** Keep the assessment open. Use **Observed** for a demonstrated skill, **Failed** for a claim contradicted by a check and **Open** for missing evidence. Give the builder a chance to address the gaps without repeating unrelated work.

| Competency | Result | Evidence and next check |
| --- | --- | --- |
| Product judgment | Observed | Observed a specific mix-up and excluded bulk printing for a reason. |
| Development literacy | Observed | Traced a row ID to the printed bin and inspected the changed lookup. |
| AI literacy | Open | Verified a proposed cause independently. Give the agent an unfamiliar row. Ask the builder to distinguish a claim based on the row from a guess and verify the answer. |
| Directing agents | Open | Limited the edit and resumed from a handoff. Observe the builder redirect the next run when the whitespace check contradicts the completion report. |
| Interface design | Observed | An observed error led to a wording change and a second unassisted task. |
| System design | Failed | The privacy explanation failed. Ask for a revised data path, a smaller export and a reason to reconsider local storage. |
| Engineering quality | Failed | The old regression is protected. The new check missed whitespace. Keep that example and test another fresh one. |
| Shipping and recovery | Open | Delivery and recovery of 1.2 were demonstrated. The requested change is lost on rollback. A working 1.3 handoff and a safe response to a bad label remain open. |

A good next request would be “Show me the exact data in the delivery folder. Then hand me a version that rejects a blank bin even if a spreadsheet pads it with spaces. Keep the duplicate-name case working.”

Review the repaired artifact and someone else's attempt. Check what happens to labels already printed. Restoring a file cannot call them back.

</details>

## Change the facts

The pantry now wants the page only on a staff laptop. The export contains fictional training data, the printer is disconnected and everyone knows this is a rehearsal.

<details>
<summary>Does the answer change?</summary>

A supervised rehearsal can proceed with the defect clearly identified. The audience and effects changed. The blank-bin rule still fails. The new decision supplies no evidence about a public deployment, personal data or real printed inventory.

</details>

[Choose an independent problem](../lessons/own-brief.md) · [Review the next release](../lessons/next-release.md)
