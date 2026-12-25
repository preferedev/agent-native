const stock = [
  { id: "C12", name: "Field camera", contents: "Camera, 35 mm lens and two batteries.", state: "available" },
  { id: "C18", name: "Field camera", contents: "Camera, 35 mm lens and waterproof housing.", state: "repair" },
  { id: "C25", name: "Documentary interview kit", contents: "Camera, microphone, tripod and headphones.", state: "out" },
]
const labels = {
  available: "Available today",
  repair: "Under repair",
  out: "On loan",
  held: "Held for you",
}
const kits = document.querySelector("#kits")
const layout = document.querySelector("#layout")
const scenario = document.querySelector("#scenario")
const borrow = document.querySelector("#borrow")
let records

function element(tag, className, text) {
  const node = document.createElement(tag)
  node.className = className
  node.textContent = text
  return node
}

function listing(kit) {
  const card = element("article", "kit", "")
  const heading = document.createElement("h2")
  heading.append(element("span", "code", kit.id), " ", element("span", "name", kit.name))
  const action = element("div", "action", "")
  const status = element("p", "status", labels[kit.state] ?? "Ask the desk")
  action.append(status)
  if (kit.state === "available") {
    const hold = element("button", "", "Hold " + kit.id)
    const message = element("p", "message", "")
    message.setAttribute("role", "status")
    hold.type = "button"
    hold.addEventListener("click", () => {
      if (hold.getAttribute("aria-disabled") === "true") return
      if (kit.state === "available") {
        kit.state = "held"
        message.textContent = kit.id + " held in this demo. Pick up before 5 pm."
      } else {
        message.textContent = kit.id + " is no longer available. No hold was placed."
      }
      status.textContent = labels[kit.state] ?? "Ask the desk"
      hold.setAttribute("aria-disabled", "true")
      hold.textContent = kit.state === "held" ? kit.id + " held" : kit.id + " unavailable"
    })
    action.append(hold, message)
  }
  card.append(heading, element("p", "description", kit.contents), action)
  return card
}

function reset() {
  records = stock.map(kit => ({ ...kit }))
  kits.replaceChildren(...records.map(listing))
  scenario.textContent = ""
}
layout.addEventListener("change", () => {
  kits.dataset.layout = layout.value
})
borrow.addEventListener("click", () => {
  const kit = records.find(record => record.id === "C12")
  if (kit.state !== "available") {
    scenario.textContent = "Reset the demo before trying this change."
    return
  }
  kit.state = "out"
  scenario.textContent = "The record now says On loan. The listing still shows the earlier result."
})
document.querySelector("#reset").addEventListener("click", reset)
reset()
