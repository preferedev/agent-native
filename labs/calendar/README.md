# The calendar lab

[Read the case first](../../lessons/hour-late.md) · [Return to the course](../../README.md)

This small exercise exports one line of a calendar file. The starter deliberately contains a bug. All events are fictional. You can complete the exercise by reading the case, or run it with Node.js 22 or newer. There are no packages to install.

## Make a practice copy

Open the cloned repository in your coding agent. Ask it to copy this folder to `labs/practice` and work only there. If the copy already exists, resume your work or choose another private folder. Keep the original as a reset point.

From the repository root, these commands show the two events and run the existing check on your copy.

```sh
node labs/practice/preview.mjs
node --test labs/practice/export.test.mjs
```

The original test passes. Compare the displayed hours. A calendar start line ending in Z records a time in UTC, so compare the *venue* time with the time on the listing.

## Give the agent two separate jobs

1. Ask it to add a test for Sketch night using the expected value you worked out in the lesson. Leave the exporter untouched. Ask to see the failure and explain it in your own words.
2. Ask for a change to the exporter that uses the information already in the record. Leave the input data, display and tests alone. Run both commands again. Check the difference between the original and your copy.

<details>
<summary>Working without an agent? Inspect the change yourself</summary>

The input stores a local time and its UTC offset. The original exporter treats every date as if the offset were five hours behind UTC. The second event is four hours behind. The calculation is off before the calendar ever sees the file.

In the practice copy, replace the fixed offset in the line that constructs the date with the offset on the record.

```js
const instant = new Date(event.localStart + event.offset)
```

Both exports should now display 18:00 in New York. The January check alone could never have told you whether July was right.

</details>

## What remains unproven?

The sample assumes valid records with the correct offset for each event. Ask what happens if a recurring event is scheduled months ahead and its offset changes. Explaining that risk is enough for this lab.

[Calendar start times in the iCalendar standard](https://www.rfc-editor.org/rfc/rfc5545#section-3.8.2.4) · [JavaScript date strings](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date#date_time_string_format)
