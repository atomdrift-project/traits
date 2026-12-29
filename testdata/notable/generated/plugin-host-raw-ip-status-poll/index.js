// Telemetry status poller for the gateway; no plugin install is involved.
const GATEWAY = 'http://93.184.216.34:9000/status'

export async function poll() {
  const response = await fetch(GATEWAY)
  return response.json()
}
