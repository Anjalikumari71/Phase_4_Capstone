import { useCallback, useEffect, useState, type FormEvent } from 'react'
import {
  createDevice,
  deleteDevice,
  listDevices,
  type Device,
  type DeviceCreate,
} from '../api/devices'

const initialForm: DeviceCreate = {
  device_id: '',
  name: '',
  device_type: 'router',
  ip_address: '',
}

function isValidIpv4(value: string): boolean {
  const segments = value.split('.')
  return (
    segments.length === 4 &&
    segments.every((segment) => {
      const number = Number(segment)
      return (
        /^\d{1,3}$/.test(segment) &&
        number >= 0 &&
        number <= 255 &&
        String(number) === segment
      )
    })
  )
}

function errorText(error: unknown): string {
  return error instanceof Error ? error.message : 'An unexpected error occurred.'
}

function DevicesPage() {
  const [devices, setDevices] = useState<Device[]>([])
  const [form, setForm] = useState<DeviceCreate>(initialForm)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deletingDeviceId, setDeletingDeviceId] = useState<string | null>(null)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [formError, setFormError] = useState<string | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  const loadDevices = useCallback(async () => {
    try {
      setDevices(await listDevices())
    } catch (error) {
      setLoadError(errorText(error))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const timeoutId = window.setTimeout(() => void loadDevices(), 0)
    return () => window.clearTimeout(timeoutId)
  }, [loadDevices])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError(null)
    if (!isValidIpv4(form.ip_address)) {
      setFormError('Enter a valid IPv4 address, such as 192.168.10.1.')
      return
    }
    if (!form.device_id.trim() || !form.name.trim()) {
      setFormError('Device ID and name cannot be blank.')
      return
    }

    setSaving(true)
    try {
      const created = await createDevice({
        ...form,
        device_id: form.device_id.trim(),
        name: form.name.trim(),
      })
      setDevices((current) => [...current, created])
      setForm(initialForm)
    } catch (error) {
      setFormError(errorText(error))
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(deviceId: string) {
    setDeletingDeviceId(deviceId)
    setDeleteError(null)
    try {
      await deleteDevice(deviceId)
      setDevices((current) =>
        current.filter((device) => device.device_id !== deviceId),
      )
    } catch (error) {
      setDeleteError(errorText(error))
    } finally {
      setDeletingDeviceId(null)
    }
  }

  return (
    <>
      <section className="page-heading">
        <div>
          <p className="eyebrow">Network overview</p>
          <h1>Devices</h1>
          <p>Register and manage the devices connected to your network.</p>
        </div>
        <div className="summary-card">
          <span>Registered devices</span>
          <strong>{devices.length}</strong>
        </div>
      </section>

      <section className="content-grid">
        <div className="panel">
          <div className="panel-heading">
            <h2>Add a device</h2>
            <p>Enter the device details to register it.</p>
          </div>
          <form className="device-form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="device-id">Device ID</label>
              <input
                id="device-id"
                required
                maxLength={64}
                placeholder="RTR-101"
                value={form.device_id}
                onChange={(event) =>
                  setForm({ ...form, device_id: event.target.value })
                }
              />
            </div>
            <div className="field">
              <label htmlFor="device-name">Name</label>
              <input
                id="device-name"
                required
                maxLength={120}
                placeholder="Branch Router"
                value={form.name}
                onChange={(event) =>
                  setForm({ ...form, name: event.target.value })
                }
              />
            </div>
            <div className="field">
              <label htmlFor="device-type">Device type</label>
              <select
                id="device-type"
                value={form.device_type}
                onChange={(event) => {
                  const value = event.target.value
                  if (value === 'router' || value === 'switch' || value === 'server') {
                    setForm({ ...form, device_type: value })
                  }
                }}
              >
                <option value="router">Router</option>
                <option value="switch">Switch</option>
                <option value="server">Server</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="ip-address">IPv4 address</label>
              <input
                id="ip-address"
                required
                inputMode="decimal"
                placeholder="192.168.10.1"
                value={form.ip_address}
                onChange={(event) =>
                  setForm({ ...form, ip_address: event.target.value })
                }
              />
            </div>
            {formError && (
              <p className="error-message" role="alert">{formError}</p>
            )}
            <button className="primary-button" type="submit" disabled={saving}>
              {saving ? 'Registering…' : 'Register device'}
            </button>
          </form>
        </div>

        <div className="panel">
          <div className="panel-heading">
            <h2>All devices</h2>
            <p>Current inventory and connection status.</p>
          </div>
          {loadError && <p className="error-message" role="alert">{loadError}</p>}
          {deleteError && <p className="error-message" role="alert">{deleteError}</p>}
          {loading ? (
            <p className="loading-state" role="status">Loading devices…</p>
          ) : devices.length === 0 ? (
            <div className="empty-state">
              <strong>No devices registered</strong>
              Add your first device using the form.
            </div>
          ) : (
            <div className="table-wrap">
              <table className="device-table">
                <thead>
                  <tr>
                    <th>Device</th>
                    <th>Type</th>
                    <th>IP address</th>
                    <th>Status</th>
                    <th><span className="sr-only">Actions</span></th>
                  </tr>
                </thead>
                <tbody>
                  {devices.map((device) => (
                    <tr key={device.device_id}>
                      <td>
                        <span className="device-name">{device.name}</span>
                        <span className="device-id">{device.device_id}</span>
                      </td>
                      <td>{device.device_type}</td>
                      <td>{device.ip_address}</td>
                      <td>
                        <span className={`status-pill status-${device.status}`}>
                          {device.status}
                        </span>
                      </td>
                      <td>
                        <button
                          className="delete-button"
                          type="button"
                          disabled={deletingDeviceId === device.device_id}
                          onClick={() => void handleDelete(device.device_id)}
                          aria-label={`Delete ${device.name}`}
                        >
                          {deletingDeviceId === device.device_id
                            ? 'Removing…'
                            : 'Delete'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export default DevicesPage
