# Why is the page empty?

[Course map](../CURRICULUM.md) · [Previous lesson](follow-data.md)

“Camera loans” appears, but all three cameras have vanished. Your agent proposes rebuilding the inventory. Before you change a record, find out how it gets onto the page.

Use the [setup guide](../START.md) to open a disposable copy of the equipment desk. Keep the original folder intact. This exercise needs a browser and three files.

## One page, three jobs

Open [index.html](../labs/equipment/index.html) as text. The heading is already there. Under it is an empty section with the ID `kits`. This is a place for the listings. Searching the HTML for C18 won't turn up a camera.

The browser reads HTML into a tree of objects called the *DOM*. A heading is one object. The empty section is another. The stylesheet [desk.css](../labs/equipment/desk.css) describes how those objects should look. The script [desk.js](../labs/equipment/desk.js) supplies the records and creates the listings.

```html
<link rel="stylesheet" href="desk.css">
<script src="desk.js" defer></script>
```

Both names are relative paths. In this page the browser looks beside the HTML file. The `defer` instruction lets the browser fetch the script while it reads the page and run it after it has parsed the HTML. That matters because the script looks up the section by ID.

## Remove one ingredient

Start with three listings and a working hold. Change one filename in the practice folder, reload the same address, then restore the name and reload before the next trial. Predict what will survive each change.

<details>
<summary>Compare the two failures</summary>

Rename `desk.css` to `away.css`. The page loses its custom appearance. The listings remain. The hold still works. Switching the layout selector may now appear to do nothing because the layout rules are gone.

Rename `desk.js` to `away.js` instead. The styled heading survives, but the kit section stays empty. The practice controls are visible in the HTML, yet nothing handles the hold simulation. Restoring the file and reloading should bring back all three listings.

</details>

Open your browser's developer tools and select **Network** before reloading. Look for the script name and whether it loaded. A missing local file may show a file error. A web host might return HTTP 404. **Console** can also show a script that loaded successfully but stopped on an error. Record the first relevant error and filename. Keep account details and request headers private.

## The source and the screen disagree

With all files restored, use **Inspect** on a camera name. The Elements view shows the live tree, including the articles the script created. View Page Source shows the original empty section. Both can be correct.

Ask the agent to change the heading in a second copy only. If the first tab still shows the old heading, compare the full file locations before diagnosing a caching problem. An agent can edit a real file without ever touching the one you're reading.

[MDN on the DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction) · [Script loading](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script) · [Chrome’s Network panel](https://developer.chrome.com/docs/devtools/network)

[Next lesson · Why did Reset remember the hold?](state.md)
