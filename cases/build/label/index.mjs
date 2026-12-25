export function heading(hour) {
  if (!Number.isInteger(hour) || hour < 13 || hour > 23) {
    throw new RangeError("This desk only accepts afternoon and evening hours")
  }
  return "Pick up before " + (hour - 12) + " pm"
}
