import { readFileSync } from "node:fs"
import { test } from "node:test"
import assert from "node:assert/strict"
import { report } from "./report.mjs"

const friday = JSON.parse(readFileSync(new URL("friday.json", import.meta.url), "utf8"))
const ready = (candidates = [], review = []) => ({ status: "ready", candidates, review })
const paused = { status: "paused", candidates: [], review: [] }

function check(input, expected) {
  const before = structuredClone(input)
  assert.deepEqual(report(input), expected)
  assert.deepEqual(report(input), expected)
  assert.deepEqual(input, before, "Leave the original records unchanged")
}

test("Friday produces one candidate and three exceptions", () => {
  check(friday, ready([{ id: "B", balance: 300 }], ["A", "D", "E"]))
})

const invoice = friday.invoices[1]
test("paid in full disappears from candidates", () => {
  check({ ...friday, invoices: [{ ...invoice, paid: invoice.total }] }, ready())
})

test("a bill due today becomes overdue tomorrow in the studio", () => {
  const row = { ...invoice, id: "NEXT", due: friday.today }
  check({ ...friday, invoices: [row] }, ready())
  check({ ...friday, today: "2026-11-21", invoices: [row] }, ready([{ id: "NEXT", balance: 300 }]))
})

test("unknown amounts and unresolved transfers go to review", () => {
  const invoices = [
    { ...invoice, id: "Z", total: null },
    { ...invoice, id: "Y", paid: null },
    { ...invoice, id: "X", state: "pending" },
    { ...invoice, id: "W", state: "dispute" },
  ]
  check({ ...friday, invoices }, ready([], ["Z", "Y", "X", "W"]))
})

test("a 30 minute feed is still valid", () => {
  const invoices = [{ ...invoice, id: "OTHER", total: 730, paid: 120 }]
  check({ ...friday, invoices, feedAgeMinutes: 30 }, ready([{ id: "OTHER", balance: 610 }]))
})

test("a stale or unknown feed pauses everything", () => {
  for (const feedAgeMinutes of [31, null]) check({ ...friday, feedAgeMinutes }, paused)
})
