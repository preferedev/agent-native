// From the repository root, using playwright-core and a local Chromium browser.
const { chromium } = require("playwright-core")
const assert = require("node:assert/strict")
const { pathToFileURL } = require("node:url")
const fs = require("node:fs")
const path = require("node:path")
const os = require("node:os")

async function equipment(page) {
  const layout = page.getByLabel("Compare layouts")
  const status = page.locator("article:first-child .status")
  const hold = page.getByRole("button", { name: "Hold C12" })
  for (const mode of ["catalog", "pickup"]) {
    await page.goto(pathToFileURL("labs/equipment/index.html").href)
    await layout.selectOption(mode)
    await page.locator("#reset").click()
    await page.keyboard.press("Tab")
    assert(await hold.evaluate(button => button === document.activeElement))
    await page.keyboard.press("Enter")
    await page.keyboard.press("Space")
    assert.match(await page.innerText(".message"), /held in this demo/)
    assert(await page.locator(".action button").evaluate(button => button === document.activeElement))
    await layout.selectOption(mode === "pickup" ? "catalog" : "pickup")
    assert.equal(await status.innerText(), "Held for you")
    await page.locator("#reset").click()
    await layout.selectOption(mode)
    await page.locator("summary").click()
    await page.locator("#borrow").click()
    assert.equal(await status.innerText(), "Available today")
    await hold.click()
    assert.equal(await status.innerText(), "On loan")
    assert.match(await page.innerText(".message"), /No hold was placed/)
    await page.locator(".name").first().evaluate(el => { el.textContent = "FieldCamera".repeat(12) })
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  }
}

async function board(page) {
  await page.goto(pathToFileURL("labs/board/site/index.html").href)
  const items = page.locator("#results li")
  assert.equal(await items.count(), 4)
  await page.getByLabel("Area").selectOption({ label: "Park Slope" })
  assert.equal(await items.count(), 2)
  assert.match(await page.innerText("#results"), /Price unconfirmed/)
  await page.getByText("Clear filters").click()
  assert.equal(await items.count(), 4)
}

async function printDesk(page) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "print-check-"))
  try {
    const file = path.join(dir, "check.html")
    fs.copyFileSync("labs/print-desk/check.html", file)
    await page.goto(pathToFileURL(file).href)
    assert.match(await page.innerText("#summary"), /Could not find/)
    for (const [formula, expected] of [
      ["Math.ceil(p*c/2)", /^14 of 17/],
      ["Math.ceil(p/2)*c", /^17 of 17/],
    ]) {
      fs.writeFileSync(path.join(dir, "paper.js"), `
        function sheetsNeeded(p, c, mode) {
          if (![p,c].every(n => Number.isInteger(n) && n >= 1 && n <= 1000)) return null
          if (mode === "single") return p*c
          return mode === "double" ? ${formula} : null
        }
      `)
      await page.reload()
      assert.match(await page.innerText("#summary"), expected)
    }
  } finally {
    fs.rmSync(dir, { recursive: true, force: true })
  }
}

async function main() {
  const browser = await chromium.launch({ executablePath: process.env.CHROME || "/usr/bin/chromium" })
  try {
    for (const width of [320, 390, 768, 1152]) {
      const page = await browser.newPage({ viewport: { width, height: 800 } })
      const errors = []
      page.on("pageerror", error => errors.push(error.message))
      page.on("request", request => {
        if (!request.url().startsWith("file:")) errors.push(request.url())
      })
      await equipment(page)
      await board(page)
      await printDesk(page)
      assert.deepEqual(errors, [])
      await page.close()
      console.log("Checked local browser examples at width", width)
    }
  } finally {
    await browser.close()
  }
}
main().catch(error => { console.error(error); process.exitCode = 1 })
