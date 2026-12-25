import { test } from "node:test"
import { strictEqual } from "node:assert"
import { readFileSync } from "node:fs"

test("the packaged desk page promises pickup before 5 pm", () => {
  const page = readFileSync("dist/index.html", "utf8")
  strictEqual(page.includes("<h1>Pick up before 5 pm</h1>"), true)
})
