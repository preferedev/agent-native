const district = document.querySelector("#district")
const results = document.querySelector("#results")
const count = document.querySelector("#count")

function priceLabel(event) {
  if (event.entry === null || event.materials === null) return "Price unconfirmed"
  const total = event.entry + event.materials
  return total === 0 ? "Free" : "$" + total
}

function render() {
  const matches = events.filter(event => !district.value || event.area === district.value)
  count.textContent = matches.length === 0
    ? "No matches. Try clearing the filters."
    : matches.length === 1 ? "1 event" : matches.length + " events"

  results.replaceChildren()
  for (const event of matches) {
    const item = document.createElement("li")
    item.textContent = [event.title, event.time, event.area, priceLabel(event)].join(" · ")
    results.append(item)
  }
}

district.addEventListener("change", render)
document.querySelector("#reset").addEventListener("click", () => {
  district.value = ""
  render()
})
render()
