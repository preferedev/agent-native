![](../assets/lessons/design.png)

# A visitor has one hand free

[Course map](../CURRICULUM.md) · [Previous lesson](hierarchy.md)

Someone is on a bus. They have thirty seconds to find a free event in Park Slope. Give them your board and that task. Avoid saying the name of the filter.

If you haven't built the filter yet, read the two proposed results below and choose which one you'd put on a phone.

> **A** · Event discovery platform. Category results. Total 0. Status successful. Reset.

> **B** · No free events in Park Slope. Show all events in Park Slope.

What does the second version tell you that the first leaves out? When might the second version also be misleading?

<details>
<summary>Compare the promises</summary>

B names the active filters and offers a way out. But the workshop has an unknown fee. “No confirmed free events in Park Slope” says what the app knows. If the button also clears the area, its label promises the wrong result. Either keep Park Slope selected or change the label to “Clear all filters.”

</details>

## Give a critique an agent can act on

“Make it look better” leaves the agent to guess what matters. Start with the decision the visitor is trying to make.

> Make the event name and total required cost easy to find together. Keep the area and time with their event. Give each filter a visible label. Use spacing to separate events so a visitor can tell which price belongs to which title. Preserve keyboard access.

That is a request about *visual hierarchy*, the order in which details draw attention. To develop taste, compare two possible orders. If all the events have the same price, what detail would you prioritize instead?

## Check the experience

1. Try a narrow browser window. At a width of 320 CSS pixels, can you read the listing without scrolling sideways?
2. Put the mouse aside. Use Tab to reach the controls, arrow keys for the area, Space for the checkbox, and Enter on the clear button. Can you tell where the keyboard focus is?
3. Click the text beside the checkbox. An associated label should toggle it. Check that a changing result count is available to assistive technology.
4. Watch someone try again. Write down where they hesitate, which detail they miss, and what they expect the button to do.

A keyboard check and a narrow window cover only part of accessibility. Avoid claiming that the whole experience is accessible on that evidence alone.

**Keep one before-and-after note.** Describe a specific action a person can now complete and one observation that supports your claim.

[W3C form labels](https://www.w3.org/WAI/tutorials/forms/labels/) · [W3C guidance on reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) · [Observing a usability test](https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing)

[Next lesson · Which change would you merge?](review.md)
