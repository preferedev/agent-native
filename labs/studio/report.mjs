// Candidate supplied for review. It produces a local report only.
export function report({ today, invoices }) {
  const candidates = invoices
    .filter(row => row.due <= today && row.total > row.paid)
    .map(row => ({ id: row.id, balance: row.total - row.paid }))
  return { status: "ready", candidates, review: [] }
}
