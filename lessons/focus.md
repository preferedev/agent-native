# Where did the button go?

[Course map](../CURRICULUM.md) · [Previous lesson](design.md)

A borrower presses Enter to hold a camera. The button disappears. The page looks tidier, but the borrower presses Tab and lands somewhere unexpected. Was the camera held?

The [equipment desk](../labs/equipment/README.md) takes another approach. Open a fresh copy. Use Tab to reach **Hold C12**. Locate the outline before you press Enter. If your browser skips buttons, check the keyboard navigation setting in your browser or operating system.

## Trace three different changes

| Question | After a successful hold | After someone else takes C12 first |
| --- | --- | --- |
| What happened to the record? | Held for you | On loan |
| Where is keyboard focus? | On the original button, now labeled C12 held | On the original button, now labeled C12 unavailable |
| What did the page tell the person? | A demo hold was placed, with a pickup deadline | The kit is no longer available and no hold was placed |

To reproduce the last column, reset, expand **Try a change at the desk**, and activate **Another borrower takes C12**. Return to **Hold C12** with Shift+Tab. After the attempt, press Space again. The outcome should stay put.

## Why keep a control that no longer works?

A native HTML button already understands keyboard activation. Its ordinary `disabled` attribute prevents activation and removes it from the usual Tab sequence. That often works well for a choice unavailable from the start. Removing or disabling the very control someone is using can also leave them without a useful focus location.

Here the button stays in place. The agent used `aria-disabled="true"` to communicate that it is unavailable. That attribute alone leaves the click handler active. The [handler](../labs/equipment/desk.js) has to check it and return early. Ask for a repeat activation test before accepting a gray button as evidence.

The message beside the action has `role="status"`. It exists before the click, so assistive technology can announce its changing text while focus stays on the button. Checking that the role exists cannot tell you what a particular screen reader will announce. Test with the browser and assistive technology you intend to support. Document missing, repeated or confusing announcements.

## A review beyond the screenshot

Ask an agent to place the available kit first. It offers to change only the visual order using CSS. Imagine C12 becomes unavailable and C25 becomes available.

**Where will someone using the keyboard go first?**

<details>
<summary>Follow the document</summary>

CSS can move something on screen while the document order stays the same. Ordinary Tab order follows the focusable elements in the document unless something else changes it. In the original starter, only C12 has a hold action. Sorting the cards cannot demonstrate a jump between two hold buttons until you provide two available kits.

In a practice copy, start C25 as available too. Compare the order you see, the order headings are read, and the order you reach the buttons. If sorting matters for everyone, sort the records before creating the cards. Consider deferring a live reorder until the person finishes their action. Reset from the original file.

</details>

[W3C on visible focus](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html) · [Status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) · [MDN on aria-disabled](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-disabled)

[Next lesson · Which change would you merge?](review.md)
