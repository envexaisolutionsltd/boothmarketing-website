import postgres, { type TransactionSql } from 'postgres'

let client: ReturnType<typeof postgres> | null = null

export function db() {
  // Defense in depth: no preview may open a production database connection.
  if (process.env.VERCEL_ENV === 'preview' || process.env.NEXT_PUBLIC_BOOTH_PREVIEW === 'true') throw new Error('Database access is disabled in previews')
  const url = process.env.POSTGRES_URL
  if (!url) throw new Error('POSTGRES_URL is not configured')
  if (!client) {
    client = postgres(url, {
      max: 1,
      prepare: false,
      // Only the fixed, disposable GitHub Actions database may use plaintext loopback.
      ssl: process.env.CI === 'true' && process.env.BOOTH_INTEGRATION_TEST === 'true' && url === 'postgres://booth:booth-ci-only@127.0.0.1:5432/booth_ci' ? false : 'require',
      idle_timeout: 20,
      connect_timeout: 10,
    })
  }
  return client
}

/** The runtime is the table owner; client-side Supabase roles must have no access. */
export async function protectPrivateTable(tx:TransactionSql,table:'bookings'|'leads'|'lead_activity'|'notification_outbox'|'request_rate_limits'|'security_scan_runs'|'security_alerts'){
  const name=tx('public.'+table)
  await tx`ALTER TABLE ${name} ENABLE ROW LEVEL SECURITY`
  await tx`REVOKE ALL PRIVILEGES ON TABLE ${name} FROM PUBLIC`
  const roles=await tx`SELECT rolname FROM pg_roles WHERE rolname IN ('anon','authenticated')`
  for(const role of roles)await tx`REVOKE ALL PRIVILEGES ON TABLE ${name} FROM ${tx(String(role.rolname))}`
}
