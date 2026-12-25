import test from "node:test"
import assert from "node:assert/strict"
import { winter } from "./events.mjs"
import { calendarStart } from "./export.mjs"

test("Open studio starts at 6 pm in New York in January", () => {
  assert.equal(calendarStart(winter), "DTSTART:20260115T230000Z")
})
