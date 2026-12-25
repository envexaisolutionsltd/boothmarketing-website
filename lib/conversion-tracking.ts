export const conversionEvents = [
  'audit_cta', 'finder_selected', 'calculator_used', 'audit_started',
  'audit_details_completed', 'audit_submitted', 'booking_confirmed',
] as const
export type ConversionEvent = typeof conversionEvents[number]

export function trackConversion(event: ConversionEvent) {
  if (typeof window === 'undefined' || !['boothmarketing.co.uk', 'www.boothmarketing.co.uk'].includes(window.location.hostname)) return
  try {
    void fetch('/api/conversion-events', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event }), keepalive: true,
    }).catch(() => {})
  } catch {}
}
