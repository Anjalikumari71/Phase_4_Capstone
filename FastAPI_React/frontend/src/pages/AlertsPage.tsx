import { useEffect, useState } from 'react'
import { listAlerts, type Alert } from '../api/devices'

function errorText(error: unknown): string {
  return error instanceof Error ? error.message : 'An unexpected error occurred.'
}

function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    listAlerts()
      .then((result) => {
        if (active) setAlerts(result)
      })
      .catch((cause: unknown) => {
        if (active) setError(errorText(cause))
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  return (
    <>
      <section className="page-heading">
        <div>
          <p className="eyebrow">Event history</p>
          <h1>Alerts</h1>
          <p>Device status transitions that need your attention.</p>
        </div>
        <div className="summary-card">
          <span>Total alerts</span>
          <strong>{alerts.length}</strong>
        </div>
      </section>
      {error && <p className="error-message" role="alert">{error}</p>}
      {loading ? (
        <p className="loading-state" role="status">Loading alerts…</p>
      ) : alerts.length === 0 ? (
        <div className="panel empty-state">
          <strong>No alerts yet</strong>
          Alerts appear when a device changes from online to offline.
        </div>
      ) : (
        <section className="alert-list" aria-label="Device alerts">
          {alerts.map((alert, index) => (
            <article
              className="alert-card"
              key={`${alert.device_id}-${alert.timestamp}-${index}`}
            >
              <span className="alert-icon" aria-hidden="true">!</span>
              <div>
                <p>{alert.message}</p>
                <time dateTime={alert.timestamp}>
                  {new Date(alert.timestamp).toLocaleString()}
                </time>
              </div>
            </article>
          ))}
        </section>
      )}
    </>
  )
}

export default AlertsPage
