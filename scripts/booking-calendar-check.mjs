import assert from 'node:assert/strict'
import { bookingDates, bookingTimes, isBookableSlot, availableBookingDays, hasAvailableSlot, BOOKING_DURATION_MINUTES } from '../lib/booking-calendar.ts'

const summer = new Date('2027-06-01T23:30:00Z')
assert.equal(bookingDates(summer)[0], '2027-06-03')
const winter = new Date('2027-01-04T23:30:00Z')
assert.equal(bookingDates(winter)[0], '2027-01-05')
// Friday to Saturday over the spring DST transition.
const friday = new Date('2027-03-26T12:00:00Z')
const dates = bookingDates(friday)
assert.equal(dates[0], '2027-03-27')
assert.equal(dates[1], '2027-03-28')
assert.equal(dates[2], '2027-03-29')
assert.equal(dates.length, 14)
assert.equal(BOOKING_DURATION_MINUTES,30)
for (const date of dates) {
  const day = new Date(date+'T12:00:00Z').getUTCDay()
  const weekend = day === 0 || day === 6
  const times = bookingTimes(date)
  assert.equal(times[0],weekend?'09:00':'15:30')
  assert.equal(times.at(-1),'19:30')
  assert.equal(times.length,weekend?22:9)
  assert(!times.includes('20:00'))
}
assert.equal(isBookableSlot(dates[0], '09:00', friday), true)
assert.equal(isBookableSlot(dates[1], '09:00', friday), true)
assert.equal(isBookableSlot(dates[2], '15:30', friday), true)
assert.equal(isBookableSlot(dates[2], '15:00', friday), false)
assert.equal(isBookableSlot(dates[2], '10:00', friday), false)
assert.equal(isBookableSlot(dates[0], '20:00', friday), false)
assert.equal(isBookableSlot('2027-02-30', '10:00', friday), false)
assert.equal(isBookableSlot('2027-03-26', '15:30', friday), false)
assert.deepEqual(bookingTimes('2027-02-30'),[])
const days = availableBookingDays(dates, new Set([dates[0]+'|10:00']))
assert.equal(hasAvailableSlot(days, dates[0], '10:00'), false)
assert.equal(hasAvailableSlot(days, dates[0], '11:30'), true)
assert.equal(hasAvailableSlot([], dates[0], '11:30'), false)
console.log('PASS: UK timezone boundaries, weekday evenings, full weekend schedule, 30-minute slots, invalid and booked-slot exclusion.')

import { bookingMatches, bookingPeriod } from '../lib/booking-ledger.ts'
const appointment={id:'ref-1',date:'2027-01-05',time:'15:30',name:'Sample User',email:'sample@example.com',company:'Example Company',notes:'Private discussion'}
assert(bookingMatches(appointment,'  EXAMPLE  '))
assert(bookingMatches(appointment,'sample@example.com'))
assert(bookingMatches(appointment,'ref-1'))
assert(bookingMatches(appointment,'2027-01-05'))
assert(bookingMatches(appointment,''))
assert(!bookingMatches(appointment,'missing'))
assert(!bookingMatches(appointment,'Private discussion'))
assert.equal(bookingPeriod(appointment,'2027-01-05'),'today')
assert.equal(bookingPeriod(appointment,'2027-01-04'),'future')
assert.equal(bookingPeriod(appointment,'2027-01-06'),'past')
console.log('PASS: private booking ledger search, reference lookup and UK civil date grouping.')
