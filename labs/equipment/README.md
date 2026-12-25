# Equipment desk

[Compare two layouts](../../lessons/pickup.md) · [Check the last kit](../../lessons/claims.md) · [Course map](../../CURRICULUM.md)

A student needs a field camera today. There are two with the same name. One is under repair. Try the listing, then find out why a correct interface still needs a rule in the shared system.

## Try the page

Download a copy of the course. Copy this folder outside the repository and open [index.html](index.html) from your file manager. Keep [desk.css](desk.css) and [desk.js](desk.js) beside it. The browser needs JavaScript. No account, server, install or real booking is involved.

1. Find the kit with a waterproof housing. Decide whether you can pick it up. Check which other kit you can hold and what it lacks.
2. Use **Compare layouts** to switch between Catalog and Pickup. Does the arrangement change which detail you notice? Try a narrow window. Match each kit code to the right status.
3. Use only the keyboard to hold the available kit. Check the button and the message. Change layouts. The hold should remain. **Reset demo** restores the original inventory and preserves the selected layout.
4. Expand **Try a change at the desk**. Let another borrower take C12. Read the unchanged listing and try to hold it. No hold should be placed. Confirm that the old action is now unavailable.

<details>
<summary>Compare the records and the action</summary>

C18 has the housing and is under repair. C12 has two batteries and no housing listed. If a waterproof housing is essential, neither listing currently meets the request. An available item is not always a suitable substitute.

An ordinary hold changes C12 to “Held for you.” When someone else has taken it first, the same click changes the listing to “On loan” and explains the failure. Changing the layout in either case should preserve that outcome.

</details>

## Direct a design change

Work in a disposable copy. Give your agent one observation. For example, both kits share a name and the operator reads the code aloud. Ask for two possible treatments of the kit code. Choose one. Keep the records, layout selector, action rules and practice controls intact.

Review the change at narrow and wide widths. Try an unusually long kit name in your copy. Ask a person to identify the camera with the housing without telling them where to look. Keep the exact question and any assistance you offered. Reopen an untouched copy to start over.

## Try two independent borrowers

Open the original page in two fresh tabs. Both tabs can hold C12. Each has a separate inventory in memory. The “another borrower” control simulates a stale listing within one tab. It cannot synchronize real visitors.

The separate [claims experiment](claims.py) uses a real SQLite database. It has no connection to the HTML page. With Python 3.10 or newer and its standard SQLite module, run this from the course root.

```sh
python3 labs/equipment/claims.py
```

The program opens a new temporary database for each rule. Both requests finish reading the empty holder before either may write. Both receive confirmations under the unconditional rule, even though only one name remains. Under the conditional rule, the confirmed borrower must match the stored holder. Either borrower can win. Rerun for a fresh database.

To try a variation, change the starting holder in a disposable script to an existing borrower. Predict which assumption fails. The program should stop at the initial availability check. That experiment exposes the limits of the setup. It does not test what a production service tells someone who arrives after the kit is gone.

## What we checked

We used Chromium 155 on Linux at widths of 320, 390, 768 and 1,152 CSS pixels. Both layouts preserved the local hold across a layout change and rejected a hold after the simulated update. We exercised keyboard activation, reset and repeated activation. The checks observed no horizontal page overflow or external page requests. These observations do not establish screen reader compatibility or which arrangement users prefer.

[Continue with the database reasoning](../../lessons/claims.md) · [Check your own interface](../../toolkit/interface.md)
