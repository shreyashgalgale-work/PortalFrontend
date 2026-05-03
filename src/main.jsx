import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// ── Optional mock API (set VITE_MOCK_API=true in .env to enable) ─────────────
if (import.meta.env.VITE_MOCK_API === 'true') {
  const { setupMocks } = await import('@/api/mock/setupMocks')
  setupMocks()
}
// ─────────────────────────────────────────────────────────────────────────────

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

