import { winter, summer } from "./events.mjs"
import { calendarStart } from "./export.mjs"

const venueTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "America/New_York",
  hour: "2-digit",
  minute: "2-digit",
})

for (const event of [winter, summer]) {
  const exported = calendarStart(event)
  const iso = exported.replace(
    /^DTSTART:(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z$/,
    "$1-$2-$3T$4:$5:$6Z",
  )
  console.log(event.title)
  console.log("  Saved:", event.localStart + event.offset)
  console.log("  Export:", exported)
  console.log("  Calendar at venue:", venueTime.format(new Date(iso)))
}
