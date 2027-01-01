import postgres from 'postgres'

let client: ReturnType<typeof postgres> | null = null

export function db() {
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
