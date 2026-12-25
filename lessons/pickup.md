# Which camera would you take home?

[Course map](../CURRICULUM.md) · [Previous lesson](hierarchy.md)

A student is filming near water. A desk clerk is calling out kit numbers. Both are looking at the same three cameras. Would you give them the same screen?

Open the [equipment desk](../labs/equipment/README.md) in a disposable copy. Try the student's task first. Find a kit with a waterproof housing that can be picked up today. Then try the clerk's task. Someone just read you the code C12. What can you promise them?

Switch from **Catalog** to **Pickup**. Keep the window wide for the first comparison.

## Choose what should line up

Catalog gives each kit a column. You can look across the first two descriptions and spot a difference near the end. Pickup gives each kit a row. Your eye can travel down the codes, then across to a status. The status and action share an edge on the right.

The screen has three different ways to say “these things belong together.”

- **Proximity.** “Available today” sits close to the hold button. Put an equal gap between every line and you lose that hint.
- **Alignment.** In Pickup, every status starts in the same column. A clerk can scan availability without reading every description.
- **Type.** Pickup gives the code a line of its own. Its fixed-width letters make short codes easy to line up. The larger camera name still competes for attention. For a clerk who hears only codes, try reversing that emphasis.

Look at C18. Proximity can create a false promise too. If the only green button sits halfway between two kits, a reader may think it applies to both. “Hold C12” helps even if the layout becomes ambiguous.

## Find the rule in the stylesheet

The selector changes an attribute called `data-layout` on the list. The [stylesheet](../labs/equipment/desk.css) contains a rule for wider windows.

```css
[data-layout="pickup"] article {
  grid-template-columns: minmax(0, 1fr) 13rem;
}
```

This excerpt gives the action column a width based on the root font size. The other column gets the remaining space and can shrink. The enclosing media query applies this arrangement from `48rem` up. Below it the content stacks. Narrow the window. Which differences between the layouts survive?

At 768 CSS pixels with our test browser's default settings, the three Pickup status areas started around 494 pixels from the left edge. At 320 pixels they started around 43 pixels, below each description. We measured alignment. We still need a person to tell us whether it helped them find the right item.

## Commission a change

Ask for one alternative in a copy, such as stronger emphasis on the code in Pickup. Protect Catalog as your comparison. Keep both names identical, change one to an unusually long name for a separate stress test, then restore it.

Give a new reader the filming task without mentioning the code or the button. Record which kit they select and why, including any help you gave. If they pick C12, find out whether they think it includes the housing. If they decline both, ask what they would need to know next.

<details>
<summary>What counts as a good result?</summary>

C18 lists the housing but is under repair. C12 is available but the listing gives no evidence that it has a housing. A well-informed decision to ask the desk may be the best outcome. Counting completed holds as success could reward the design that sends someone home with the wrong equipment.

If visitors consistently find the right accessory but clerks mix up codes, change Pickup for the clerks. If both groups miss the repair state, fix that common problem first.

</details>

Keep the original and revised view with a short [interface review](../toolkit/interface.md). An untested design is a proposal. State what would change your mind.

[Responsive design on MDN](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design) · [GOV.UK type scale](https://design-system.service.gov.uk/styles/type-scale/) · [Spacing](https://design-system.service.gov.uk/styles/spacing/)

[Next lesson · A visitor has one hand free](design.md)
