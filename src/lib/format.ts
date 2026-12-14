const dateFormatter = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' })
const dateTimeFormatter = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' })

/** Formats a YYYY-MM-DD calendar date as a local date, or "—" when empty. */
export function formatDate(value: string): string {
  if (!value) return '—'
  const [year, month, day] = value.split('-').map(Number)
  return dateFormatter.format(new Date(year, month - 1, day))
}

/** Formats an ISO timestamp as a local date and time. */
export function formatDateTime(iso: string): string {
  return dateTimeFormatter.format(new Date(iso))
}
