import { readFileSync, writeFileSync, mkdirSync } from "node:fs"
import { heading } from "desk-label"

const hours = JSON.parse(readFileSync("hours.json", "utf8"))
const text = heading(hours.close)
const html = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Equipment desk</title>
<h1>${text}</h1>
<p>Bring photo ID to the equipment desk.</p>
</html>
`
mkdirSync("dist", { recursive: true })
writeFileSync("dist/index.html", html)
