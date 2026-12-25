# Print desk

[Understand the order](../../lessons/sheets.md) · [Review a handoff](../../lessons/handoff.md) · [Course map](../../CURRICULUM.md)

Build a local tool for a print shop. An operator knows the number of pages in one document and needs enough paper for all requested copies. The shop never gives the tool a document.

## Start with an empty folder

Create `print-desk` outside this repository or continue with the [heading you made earlier](../../lessons/first-session.md). Open just that folder in a local coding agent. Save a copy before the first change. The finished page and its checks run in a browser without an account, a server or a package installation.

## Give the agent this contract

Copy the text below into your session. Review the proposed example before you authorize the edit.

> Build a local paper estimator for a print counter. Before editing, show an example that would expose an incorrect double-sided estimate. Wait for my review.
>
> Use only index.html and paper.js. The page must work when opened directly from disk. Use a classic script, no imports. Keep the form and its event handlers in index.html. Put only the calculation in paper.js so it can run on a page without a form. No document upload, storage, network, packages or publishing.
>
> In paper.js define a top-level function named sheetsNeeded(pages, copies, mode). Pages per copy and copies must each be whole numbers between 1 and 1,000 inclusive. Accept only the strings "single" and "double" for mode. Return the total sheet count as a number. Return null for invalid arguments, including numeric strings. Use that same function on the page.
>
> Each copy starts on a fresh sheet. A single-sided sheet holds one page and a double-sided sheet holds two. Never share a sheet across copies.
>
> Label both fields and both print modes. Let the operator calculate using only the keyboard. Show the total with its unit. As soon as an input changes, recompute or clear the old result. Explain how to fix invalid entries. Show me the changed files and report any checks you could not run.

## Check the operator’s experience

Open `index.html`. Give yourself 10 sheets in the tray. Can you print three double-sided copies of seven pages?

<details>
<summary>Check the tray</summary>

Each copy takes four sheets. You need 12. You are two short. Switch to single-sided. You now need 21. If the page keeps showing 12 until the next calculation, the operator could load the wrong amount.

</details>

Try leaving the page count empty, entering a fraction and entering 1,001 copies. Look for a clear correction and no stale estimate. Use Tab and the keyboard to finish another order. Narrow the window until it resembles a phone. The units and result should remain visible.

## Check the calculation separately

1. Make a disposable copy of the finished folder. Keep it separate from the agent’s workspace.
2. Copy the original [check.html](check.html) from the downloaded course beside `paper.js` in that disposable copy. If you only have GitHub open, use **Download raw file** on the file page. Open only local files you have reviewed.
3. Open `check.html` in a browser. You should see a count and a row for each order. If you downloaded the check separately, open it only after you have saved it beside the script. A missing function produces instructions instead of a pass. Check that the file is named `paper.js` and declares the function outside any page event handler.
4. If a row fails, give the agent the inputs, expected answer and actual answer. Keep the original check separate. After a repair, make a fresh test copy and repeat.

The check runs the supplied script in your browser. It tests example inputs, including invalid ones. It cannot determine whether the page calls the function, whether someone can use the interface or whether the folder is safe to share.

## Keep the evidence

Record one order that catches a faulty calculation, one that would have missed it, and one input you chose after the agent finished. Keep the checked version separate from the next change. To reset, reopen a fresh copy of the original folder.

[Continue with the handoff](../../lessons/handoff.md) · [Compare the different levels of testing](../../lessons/verification.md)
