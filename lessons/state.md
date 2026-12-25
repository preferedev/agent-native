# Why did Reset remember the hold?

[Course map](../CURRICULUM.md) · [Previous lesson](page.md)

An agent simplifies one line of the equipment desk. It says the new version shows exactly the same three records on startup. That is true. It also breaks Reset.

Here is the proposed change to [desk.js](../labs/equipment/desk.js). A minus marks the old line. A plus marks its replacement.

```diff
-  records = stock.map(kit => ({ ...kit }))
+  records = stock
```

## Read the old line in pieces

`stock` names a list of three objects. Each object holds the facts about a kit. `records` names the list the desk uses right now. The equals sign assigns the result on the right to the name on the left.

The original calls `map`. It visits each item and builds a new list from the values a function returns. Here the arrow introduces a small function. For each `kit`, it returns a new object containing that kit's fields. Think of three original forms and three photocopies.

The next line calls `records.map(listing)`. The function named `listing` takes one kit as its input and returns one article for the page. This time the output list contains page elements. The browser replaces the old listings with those elements.

## What happens after the page appears?

For an available kit, `listing` creates a button and registers a function to run later on a click. That function still has access to the kit it was given. Programmers call this a *closure*. It can read the current state of that object even if the text on the screen was drawn earlier.

```js
if (kit.state === "available") {
  kit.state = "held"
}
```

This excerpt compares a value using `===`, then changes a field using `=`. In the original, the object that changes is a working copy. The agent's shorter version gives the original list two names.

**Predict what happens after Hold C12, Reset demo, then a full reload.**

<details>
<summary>Track the original object</summary>

With the proposed line, the hold changes C12 in `stock` itself. Reset renders that same changed object again. It still says “Held for you.” Reloading starts the script over from the saved file and restores availability.

Try it in a copy. Check a second proposed fix, `records = [...stock]`. This creates a new list but the same objects are still inside it. The hold survives Reset again. Restore the original line and repeat. C12 should now be available after Reset.

</details>

## When would the original stop working?

The kit fields here contain text. If the desk later stores a nested object such as `kit.loan.holder`, copying just the outer fields still shares that inner object. This is called a *shallow copy*. An agent should show which object is being changed before deciding how much to copy.

A useful review request is “show me which data changes during a hold and which data Reset reads.” A screenshot taken at startup can't answer it.

[MDN on map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map) · [Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)

[Next lesson · Where did the save go?](request.md)
