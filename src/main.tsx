// App entry point. Vite loads this file first (see index.html).
// It mounts the React app into <div id="root"> and wraps it with the router and the login provider.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter } from 'react-router-dom'
import App from './App'
import { ErrorBoundary } from './components/ErrorBoundary'
import { AuthProvider } from './features/auth/AuthContext'
import './styles/index.css'

// Hosted preview pages can't use path URLs, so the published build routes in memory.
const Router = import.meta.env.VITE_PUBLISH ? MemoryRouter : BrowserRouter

// Order matters: Router (page navigation) > AuthProvider (who is logged in) > App (the list of pages).
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <Router>
      <AuthProvider><App /></AuthProvider>
    </Router>
    </ErrorBoundary>
  </StrictMode>,
)
