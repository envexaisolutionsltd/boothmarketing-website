export type Booking = { id: string; date: string; time: string; name: string; email: string; company: string; notes: string }
export type Period = 'all' | 'today' | 'future' | 'past'

export function bookingMatches(booking:Booking, query:string):boolean {
  const term=query.trim().toLowerCase()
  return !term||[booking.name,booking.email,booking.company,booking.date,booking.time,booking.id].some(v=>v.toLowerCase().includes(term))
}

export function bookingPeriod(booking:Booking,today:string):Exclude<Period,'all'> {
  return booking.date===today?'today':booking.date>today?'future':'past'
}
