export function calendarStart(event) {
  const instant = new Date(event.localStart + "-05:00")
  const stamp = instant.toISOString().replace(/[-:]/g, "").replace(".000", "")
  return "DTSTART:" + stamp
}
