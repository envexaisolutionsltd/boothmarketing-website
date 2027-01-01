/** Shared native booking policy. Dates and slots are civil time in Europe/London. */
export const BOOKING_TIMEZONE = 'Europe/London'
export const BOOKING_DURATION_MINUTES = 30
export const BOOKING_WINDOW_DAYS = 14
export const BOOKING_HOURS_LABEL = 'Monday–Friday 3:30pm–8pm; Saturday–Sunday 9am–8pm'
export type BookingDay = { date: string; times: string[] }

export function bookingDates(now = new Date()): string[] {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: BOOKING_TIMEZONE, year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(now)
  const get = (type: string) => Number(parts.find(p => p.type === type)?.value)
  // UTC noon is a calendar arithmetic anchor, not an appointment instant.
  const d = new Date(Date.UTC(get('year'), get('month') - 1, get('day'), 12))
  return Array.from({length: BOOKING_WINDOW_DAYS}, () => {
    d.setUTCDate(d.getUTCDate() + 1)
    return d.toISOString().slice(0, 10)
  })
}

export function bookingTimes(date: string): string[] {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return []
  const d = new Date(date+'T12:00:00Z')
  if (!Number.isFinite(d.getTime()) || d.toISOString().slice(0,10)!==date) return []
  const day = d.getUTCDay()
  const start = day === 0 || day === 6 ? 9*60 : 15*60+30
  const close = 20*60
  const times: string[] = []
  for(let minute=start; minute+BOOKING_DURATION_MINUTES<=close; minute+=BOOKING_DURATION_MINUTES) {
    times.push(`${String(Math.floor(minute/60)).padStart(2,'0')}:${String(minute%60).padStart(2,'0')}`)
  }
  return times
}

export function isBookableSlot(date: string, time: string, now = new Date()): boolean {
  return bookingDates(now).includes(date) && bookingTimes(date).includes(time)
}

export function availableBookingDays(dates: string[], taken: ReadonlySet<string>): BookingDay[] {
  return dates.map(date => ({
    date,
    times: bookingTimes(date).filter(time => !taken.has(`${date}|${time}`)),
  }))
}

export function hasAvailableSlot(days: BookingDay[], date: string, time: string): boolean {
  return days.some(day => day.date === date && day.times.includes(time))
}
