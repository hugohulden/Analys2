import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'katex/dist/katex.min.css'
import './index.css'
import App from './App'
import { StoreProvider } from './state/store'
import { registerSW } from 'virtual:pwa-register'

// Sök efter ny version vid start, när appen visas igen och varje timme.
// Ny service worker tar över direkt och sidan laddas om (registerType: autoUpdate).
if ('serviceWorker' in navigator && !import.meta.env.DEV) {
  registerSW({
    immediate: true,
    onRegisteredSW(_url, reg) {
      if (!reg) return
      const check = () => { if (navigator.onLine) reg.update().catch(() => {}) }
      setInterval(check, 60 * 60 * 1000)
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check() })
    },
  })
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <StoreProvider>
      <App />
    </StoreProvider>
  </StrictMode>,
)
