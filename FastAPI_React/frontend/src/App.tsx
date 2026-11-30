import { useCallback, useEffect, useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { apiGet } from './api/client'
import './App.css'

type BackendState = 'checking' | 'online' | 'offline'

function App() {
  const [backendState, setBackendState] = useState<BackendState>('checking')

  const checkBackend = useCallback(async () => {
    try {
      const health = await apiGet<{ status: string }>('/health')
      setBackendState(health.status === 'ok' ? 'online' : 'offline')
    } catch {
      setBackendState('offline')
    }
  }, [])

  useEffect(() => {
    const initialCheck = window.setTimeout(() => void checkBackend(), 0)
    const intervalId = window.setInterval(() => void checkBackend(), 30_000)
    return () => {
      window.clearTimeout(initialCheck)
      window.clearInterval(intervalId)
    }
  }, [checkBackend])

  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink className="brand" to="/">
          <span className="brand-mark" aria-hidden="true">N</span>
          <span>NetPulse</span>
        </NavLink>
        <nav className="primary-nav" aria-label="Main navigation">
          <NavLink to="/" end>Devices</NavLink>
          <NavLink to="/alerts">Alerts</NavLink>
        </nav>
        <div className={`connection-state connection-${backendState}`} role="status">
          <span className="connection-dot" aria-hidden="true" />
          API {backendState}
        </div>
      </header>
      <main className="main-content">
        <Outlet />
      </main>
      <footer className="site-footer">
        <span>NetPulse Network Operations</span>
        <span>FastAPI · React</span>
      </footer>
    </div>
  )
}

export default App
