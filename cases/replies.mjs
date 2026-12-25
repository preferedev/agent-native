// Node.js 22+. Synthetic responses, no service or clock required.
import assert from "node:assert/strict"

async function interpret(response) {
  if (response.status !== 200) return "Unavailable"
  let data
  try {
    data = await response.json()
  } catch {
    return "Unreadable"
  }
  if (!Array.isArray(data?.events) ||
      !data.events.every(name => typeof name === "string" && name.trim() !== "")) {
    return "Wrong format"
  }
  return data.events.length === 0 ? "No events" : data.events.join(", ")
}

for (const [response, expected] of [
  [Response.json({ events: [] }), "No events"],
  [Response.json({ events: null }), "Wrong format"],
  [Response.json({ events: ["  "] }), "Wrong format"],
  [new Response("<html>Sign in</html>"), "Unreadable"],
  [Response.json({ events: [] }, { status: 503 }), "Unavailable"],
  [Response.json({ events: [] }, { status: 202 }), "Unavailable"],
]) {
  const result = await interpret(response)
  console.log(response.status, result)
  assert.equal(result, expected)
}

function board(rule) {
  let selected
  let latest = 0
  let text
  return {
    choose(area) {
      selected = area
      const request = ++latest
      text = "Loading"
      return async response => {
        const result = await interpret(response)
        if (rule === "area" && area !== selected) return
        if (rule === "request" && request !== latest) return
        text = result
      }
    },
    read() { return text },
  }
}

for (const rule of ["arrival", "area", "request"]) {
  const page = board(rule)
  const first = page.choose("North")
  const second = page.choose("South")
  const third = page.choose("North")
  await third(Response.json({ events: ["New reading"] }))
  assert.equal(page.read(), "New reading")
  await second(Response.json({ events: ["South recital"] }))
  const intermediate = page.read()
  await first(Response.json({ events: ["Old reading"] }))
  console.log(rule, intermediate, "=>", page.read())
  assert.equal(intermediate, rule === "arrival" ? "South recital" : "New reading")
  assert.equal(page.read(), rule === "request" ? "New reading" : "Old reading")
}
