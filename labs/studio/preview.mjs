import { readFileSync } from "node:fs"
import { report } from "./report.mjs"

const input = JSON.parse(readFileSync(new URL("friday.json", import.meta.url), "utf8"))
console.log(JSON.stringify(report(input), null, 2))
