import { db } from './db'
import { conversionEvents, type ConversionEvent } from './conversion-tracking'

export async function getConversionReport() {
  const sql = db()
  const exists = await sql`SELECT to_regclass('public.conversion_daily_counts') AS name`
  const counts = Object.fromEntries(conversionEvents.map(event => [event, 0])) as Record<ConversionEvent, number>
  if (!exists[0]?.name) return counts
  const rows = await sql`SELECT event, SUM(count)::text AS total FROM conversion_daily_counts
    WHERE day >= (CURRENT_TIMESTAMP AT TIME ZONE 'UTC')::date - 29
    GROUP BY event`
  for (const row of rows) {
    if ((conversionEvents as readonly string[]).includes(row.event)) counts[row.event as ConversionEvent] = Number(row.total)
  }
  return counts
}
